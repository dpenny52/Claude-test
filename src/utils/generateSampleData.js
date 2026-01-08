import Anthropic from '@anthropic-ai/sdk'

export async function generateSampleData() {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY

  if (!apiKey || apiKey === 'your_api_key_here') {
    throw new Error('Please set your Anthropic API key in the .env file')
  }

  const anthropic = new Anthropic({
    apiKey: apiKey,
    dangerouslyAllowBrowser: true // Note: For demo purposes only. Use backend proxy in production.
  })

  try {
    const message = await anthropic.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: `Generate realistic sample data for a form with these fields. Return ONLY a JSON object with no additional text or markdown formatting.

Fields:
- field1: Name (full name)
- field2: Email (must be valid format)
- field3: Phone (US format with area code)
- field4: Address (street address)
- field5: City
- field6: Country
- field7: Occupation
- field8: Company
- field9: Hobby
- field10: Favorite Color

Make the data contextually consistent (e.g., the name should match the email, occupation should fit with the company). Generate varied, interesting data each time. Return only valid JSON.`
      }]
    })

    // Extract the text content from the response
    const responseText = message.content[0].text

    // Parse the JSON response
    let parsedData
    try {
      parsedData = JSON.parse(responseText)
    } catch (parseError) {
      // If direct parsing fails, try to extract JSON from markdown code blocks
      const jsonMatch = responseText.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/)
      if (jsonMatch) {
        parsedData = JSON.parse(jsonMatch[1])
      } else {
        throw new Error('Failed to parse response as JSON')
      }
    }

    // Validate that all required fields are present
    const requiredFields = ['field1', 'field2', 'field3', 'field4', 'field5', 'field6', 'field7', 'field8', 'field9', 'field10']
    const missingFields = requiredFields.filter(field => !parsedData[field])

    if (missingFields.length > 0) {
      throw new Error(`Missing fields in response: ${missingFields.join(', ')}`)
    }

    return parsedData
  } catch (error) {
    if (error.status === 401) {
      throw new Error('Invalid API key. Please check your .env file')
    } else if (error.status === 429) {
      throw new Error('Rate limit exceeded. Please try again in a moment')
    } else if (error.message) {
      throw new Error(error.message)
    } else {
      throw new Error('Failed to generate sample data. Please try again')
    }
  }
}
