import { NextRequest, NextResponse } from 'next/server'

// Mock response structure matching the frontend's CalculationResult type
async function generateMockCalculation(
  problemStatement: string,
  monthlySessions: number,
  kbDocuments: number,
  tokensPerRequest: string,
  modelSelection: string
) {
  // Simulate processing delay
  await new Promise((resolve) => setTimeout(resolve, 1500))

  // Parse token count
  const tokenMap: Record<string, number> = {
    '1K': 1000,
    '5K': 5000,
    '10K': 10000,
    '25K': 25000,
  }
  const tokensPerReq = tokenMap[tokensPerRequest] || 5000

  // Model pricing (input/output per token)
  const modelPricing: Record<string, { input: number; output: number }> = {
    'GPT-5': { input: 0.0015, output: 0.002 },
    'GPT-5 Mini': { input: 0.00015, output: 0.0002 },
    'GPT-5 Nano': { input: 0.00005, output: 0.0001 },
  }
  const pricing = modelPricing[modelSelection] || modelPricing['GPT-5 Mini']

  // Calculate architecture based on problem statement
  const hasEscalation = problemStatement.toLowerCase().includes('escalat')
  const hasMultipleAgents = problemStatement.toLowerCase().includes('multiple')
  const isComplex =
    problemStatement.split(' ').length > 20 &&
    (hasEscalation || hasMultipleAgents || monthlySessions > 10000)

  const agents = [
    {
      type: 'manager' as const,
      name: 'Main Orchestrator',
      count: 1,
      description: 'Primary agent managing workflow distribution and responses',
    },
  ]

  if (isComplex || hasEscalation) {
    agents.push({
      type: 'sub_agent' as const,
      name: 'Support Sub-Agent',
      count: 2,
      description: 'Specialized agents for different support tiers',
    })
    agents.push({
      type: 'sub_agent' as const,
      name: 'Knowledge Base Agent',
      count: 1,
      description: 'Agent for retrieving and processing KB documents',
    })
  } else {
    agents.push({
      type: 'independent' as const,
      name: 'Knowledge Agent',
      count: 1,
      description: 'Independent agent for knowledge retrieval',
    })
  }

  if (hasMultipleAgents || monthlySessions > 8000) {
    agents.push({
      type: 'independent' as const,
      name: 'Analytics Agent',
      count: 1,
      description: 'Independent agent for tracking and analytics',
    })
  }

  // Calculate costs
  const inputTokensPerMonth = Math.ceil((monthlySessions * tokensPerReq * 0.4) / 1000) * 1000
  const outputTokensPerMonth = Math.ceil((monthlySessions * tokensPerReq * 0.6) / 1000) * 1000

  const inputCost = (inputTokensPerMonth / 1000) * pricing.input
  const outputCost = (outputTokensPerMonth / 1000) * pricing.output
  const tokenCost = inputCost + outputCost

  const platformCosts = [
    {
      item: 'Agent Orchestration',
      unit_price: 99.0,
      quantity: agents.length,
      subtotal: 99.0 * agents.length,
    },
    {
      item: 'Knowledge Base Integration',
      unit_price: 49.0,
      quantity: Math.max(1, Math.ceil(kbDocuments / 100)),
      subtotal: 49.0 * Math.max(1, Math.ceil(kbDocuments / 100)),
    },
    {
      item: 'Monthly Base Fee',
      unit_price: 199.0,
      quantity: 1,
      subtotal: 199.0,
    },
  ]

  const platformTotal = platformCosts.reduce((sum, cost) => sum + cost.subtotal, 0)

  const totalMonthly = platformTotal + tokenCost

  return {
    architecture: {
      agents,
    },
    costs: {
      platform: platformCosts,
      tokens: [
        {
          model: modelSelection,
          input_tokens: inputTokensPerMonth,
          output_tokens: outputTokensPerMonth,
          input_cost: parseFloat(inputCost.toFixed(4)),
          output_cost: parseFloat(outputCost.toFixed(4)),
        },
      ],
      total_monthly: parseFloat(totalMonthly.toFixed(2)),
    },
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      problem_statement,
      monthly_sessions,
      kb_documents,
      tokens_per_request,
      model_selection,
    } = body

    // Validate required fields
    if (!problem_statement || !monthly_sessions || !tokens_per_request || !model_selection) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Generate calculation result
    const result = await generateMockCalculation(
      problem_statement,
      monthly_sessions,
      kb_documents || 10,
      tokens_per_request,
      model_selection
    )

    // TODO: In production, integrate with the Lyzr Credit Calculator Manager agent
    // const agentResponse = await fetch('https://api.lyzr.ai/agents/credit-calculator', {
    //   method: 'POST',
    //   headers: { 'Authorization': `Bearer ${process.env.LYZR_API_KEY}` },
    //   body: JSON.stringify({ problem_statement })
    // })
    // const agentData = await agentResponse.json()

    return NextResponse.json(result, {
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    })
  } catch (error) {
    console.error('Error in /api/calculate:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
