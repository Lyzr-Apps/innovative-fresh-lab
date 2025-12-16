'use client'

import { useState } from 'react'
import {
  ChevronDown,
  ChevronUp,
  Plus,
  Minus,
  X,
  Check,
  Download,
  RefreshCw,
  Loader2,
  AlertCircle,
  DollarSign,
  Settings,
  GitBranch,
  Zap,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

// Types
interface CalculationResult {
  architecture: {
    agents: Array<{
      type: 'manager' | 'sub_agent' | 'independent'
      name: string
      count: number
      description: string
    }>
  }
  costs: {
    platform: Array<{
      item: string
      unit_price: number
      quantity: number
      subtotal: number
    }>
    tokens: Array<{
      model: string
      input_tokens: number
      output_tokens: number
      input_cost: number
      output_cost: number
    }>
    total_monthly: number
  }
}

// Component: Problem Statement Input
function ProblemStatementInput({
  value,
  onChange,
}: {
  value: string
  onChange: (value: string) => void
}) {
  const characterCount = value.length
  const maxLength = 2000

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-base text-blue-400">
          Problem Statement
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Textarea
          placeholder="Describe your agentic app requirement..."
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={8}
          className="bg-slate-900 border-slate-600 text-white placeholder:text-slate-500 resize-none"
          maxLength={maxLength}
        />
        <div className="mt-3 text-right text-sm text-slate-400">
          {characterCount} / {maxLength} characters
        </div>
      </CardContent>
    </Card>
  )
}

// Component: Parameter Input
function ParameterInput({
  label,
  value,
  onChange,
  min,
  max,
}: {
  label: string
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
}) {
  return (
    <div className="flex items-center justify-between">
      <Label className="text-slate-300 text-sm">{label}</Label>
      <div className="flex items-center gap-2">
        <button
          onClick={() =>
            onChange(Math.max(min || 0, value - (label.includes('Sessions') ? 100 : 1)))
          }
          className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-slate-200"
        >
          <Minus size={16} />
        </button>
        <Input
          type="number"
          value={value}
          onChange={(e) => {
            const newValue = parseInt(e.target.value) || 0
            if (!max || newValue <= max) {
              onChange(newValue)
            }
          }}
          className="w-24 bg-slate-900 border-slate-600 text-white text-center font-mono"
          min={min}
          max={max}
        />
        <button
          onClick={() =>
            onChange(Math.min(max || Infinity, value + (label.includes('Sessions') ? 100 : 1)))
          }
          className="p-1 hover:bg-slate-700 rounded text-slate-400 hover:text-slate-200"
        >
          <Plus size={16} />
        </button>
      </div>
    </div>
  )
}

// Component: Architecture Diagram
function ArchitectureDiagram({
  agents,
}: {
  agents: Array<{ type: string; name: string; count: number }>
}) {
  const agentsByType = {
    manager: agents.filter((a) => a.type === 'manager'),
    sub_agent: agents.filter((a) => a.type === 'sub_agent'),
    independent: agents.filter((a) => a.type === 'independent'),
  }

  const getColor = (type: string) => {
    switch (type) {
      case 'manager':
        return 'bg-blue-500'
      case 'sub_agent':
        return 'bg-purple-500'
      case 'independent':
        return 'bg-cyan-500'
      default:
        return 'bg-slate-500'
    }
  }

  const getLabel = (type: string) => {
    switch (type) {
      case 'manager':
        return 'Manager Agent'
      case 'sub_agent':
        return 'Sub-Agents'
      case 'independent':
        return 'Independent Agents'
      default:
        return 'Agent'
    }
  }

  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-base text-blue-400 flex items-center gap-2">
          <GitBranch size={18} />
          Architecture Diagram
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center justify-center gap-8 min-h-40">
          {agentsByType.manager.length > 0 && (
            <div className="flex flex-col items-center gap-2">
              <div
                className={cn(
                  'w-20 h-20 rounded-lg flex items-center justify-center text-white font-bold text-center px-2',
                  getColor('manager')
                )}
              >
                <span className="text-xs">Manager Agent</span>
              </div>
              <Badge variant="outline" className="text-xs border-slate-600">
                {agentsByType.manager[0].count}
              </Badge>
            </div>
          )}

          {agentsByType.sub_agent.length > 0 && (
            <div className="flex flex-col items-center gap-4">
              {agentsByType.sub_agent.length > 0 && (
                <div className="text-slate-500 text-xs">↓</div>
              )}
              <div className="flex gap-4">
                {agentsByType.sub_agent.slice(0, 3).map((agent, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2">
                    <div
                      className={cn(
                        'w-16 h-16 rounded-lg flex items-center justify-center text-white font-bold text-center px-2',
                        getColor('sub_agent')
                      )}
                    >
                      <span className="text-xs">Sub-Agent</span>
                    </div>
                    <Badge variant="outline" className="text-xs border-slate-600">
                      {agent.count}
                    </Badge>
                  </div>
                ))}
                {agentsByType.sub_agent.length > 3 && (
                  <div className="flex items-center justify-center w-16">
                    <span className="text-slate-400 text-xs">+{agentsByType.sub_agent.length - 3}</span>
                  </div>
                )}
              </div>
            </div>
          )}

          {agentsByType.independent.length > 0 && (
            <div className="flex flex-col items-center gap-2">
              <div
                className={cn(
                  'w-20 h-20 rounded-lg flex items-center justify-center text-white font-bold text-center px-2',
                  getColor('independent')
                )}
              >
                <span className="text-xs">Independent</span>
              </div>
              <Badge variant="outline" className="text-xs border-slate-600">
                {agentsByType.independent[0].count}
              </Badge>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

// Component: Architecture Summary Table
function ArchitectureSummary({
  agents,
}: {
  agents: Array<{ type: string; name: string; count: number; description: string }>
}) {
  return (
    <Card className="bg-slate-800 border-slate-700">
      <CardHeader>
        <CardTitle className="text-base text-blue-400">Architecture Summary</CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow className="border-slate-700 hover:bg-transparent">
              <TableHead className="text-blue-400 font-semibold">Component Type</TableHead>
              <TableHead className="text-blue-400 font-semibold">Name</TableHead>
              <TableHead className="text-blue-400 font-semibold text-right">Count</TableHead>
              <TableHead className="text-blue-400 font-semibold">Description</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {agents.map((agent, idx) => (
              <TableRow key={idx} className="border-slate-700 hover:bg-slate-700/50">
                <TableCell className="text-slate-300 capitalize">{agent.type.replace('_', ' ')}</TableCell>
                <TableCell className="text-white font-mono">{agent.name}</TableCell>
                <TableCell className="text-white font-mono text-right">{agent.count}</TableCell>
                <TableCell className="text-slate-400 text-sm">{agent.description}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}

// Component: Cost Breakdown Table
function CostBreakdownTable({
  title,
  headers,
  rows,
  className,
}: {
  title: string
  headers: string[]
  rows: Array<Record<string, string | number>>
  className?: string
}) {
  return (
    <div className={className}>
      <h3 className="text-sm font-semibold text-blue-400 mb-3">{title}</h3>
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="border-slate-700 hover:bg-transparent">
              {headers.map((header) => (
                <TableHead
                  key={header}
                  className="text-blue-300 font-semibold text-xs"
                >
                  {header}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, idx) => (
              <TableRow key={idx} className="border-slate-700 hover:bg-slate-700/50">
                {headers.map((header) => {
                  const value = row[header]
                  const isNumeric = typeof value === 'number'
                  return (
                    <TableCell
                      key={header}
                      className={cn(
                        'text-slate-300 text-xs',
                        isNumeric && 'text-right font-mono'
                      )}
                    >
                      {isNumeric
                        ? typeof value === 'number' && value > 10
                          ? `$${value.toFixed(2)}`
                          : `$${value.toFixed(4)}`
                        : value}
                    </TableCell>
                  )
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

// Component: Total Cost Display
function TotalCostDisplay({ totalMonthly }: { totalMonthly: number }) {
  return (
    <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-blue-500/30">
      <CardHeader className="border-b border-slate-700 pb-4">
        <CardTitle className="text-sm text-slate-400">Monthly Cost Estimate</CardTitle>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="flex items-baseline gap-2">
          <span className="text-slate-400 text-lg">$</span>
          <span className="text-5xl font-bold text-blue-400 font-mono">
            {totalMonthly.toFixed(2)}
          </span>
          <span className="text-slate-400 text-lg">/month</span>
        </div>
        <p className="text-slate-500 text-xs mt-4">
          Based on your current architecture and usage parameters
        </p>
      </CardContent>
    </Card>
  )
}

// Component: Loading Skeleton
function LoadingSkeleton() {
  return (
    <div className="space-y-4">
      <div className="h-64 bg-slate-700 rounded-lg animate-pulse" />
      <div className="h-40 bg-slate-700 rounded-lg animate-pulse" />
      <div className="h-32 bg-slate-700 rounded-lg animate-pulse" />
    </div>
  )
}

// Main Page Component
export default function CreditsCalculatorPage() {
  const [problemStatement, setProblemStatement] = useState(
    'Customer support chatbot with FAQ knowledge base and ticket escalation to Slack'
  )
  const [monthlySessions, setMonthlySessions] = useState(5000)
  const [kbDocuments, setKbDocuments] = useState(10)
  const [tokensPerRequest, setTokensPerRequest] = useState('5K')
  const [modelSelection, setModelSelection] = useState('GPT-5 Mini')
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<CalculationResult | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleCalculate = async () => {
    if (!problemStatement.trim()) {
      setError('Please enter a problem statement')
      return
    }

    setLoading(true)
    setError(null)

    try {
      const response = await fetch('/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          problem_statement: problemStatement,
          monthly_sessions: monthlySessions,
          kb_documents: kbDocuments,
          tokens_per_request: tokensPerRequest,
          model_selection: modelSelection,
        }),
      })

      if (!response.ok) {
        throw new Error('Failed to calculate credits')
      }

      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setProblemStatement(
      'Customer support chatbot with FAQ knowledge base and ticket escalation to Slack'
    )
    setMonthlySessions(5000)
    setKbDocuments(10)
    setTokensPerRequest('5K')
    setModelSelection('GPT-5 Mini')
    setResult(null)
    setError(null)
  }

  const handleExport = () => {
    if (!result) return

    const csvContent = generateCSV(result)
    const element = document.createElement('a')
    element.setAttribute('href', 'data:text/csv;charset=utf-8,' + encodeURIComponent(csvContent))
    element.setAttribute('download', 'credit-calculation.csv')
    element.style.display = 'none'
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  const generateCSV = (data: CalculationResult) => {
    let csv = 'Lyzr Credit Calculator Report\n\n'
    csv += 'ARCHITECTURE SUMMARY\n'
    csv += 'Component Type,Name,Count,Description\n'
    data.architecture.agents.forEach((agent) => {
      csv += `${agent.type},${agent.name},${agent.count},"${agent.description}"\n`
    })
    csv += '\nPLATFORM COSTS\n'
    csv += 'Item,Unit Price,Quantity,Subtotal\n'
    data.costs.platform.forEach((cost) => {
      csv += `${cost.item},${cost.unit_price},${cost.quantity},${cost.subtotal}\n`
    })
    csv += '\nTOKEN COSTS\n'
    csv += 'Model,Input Tokens,Output Tokens,Input Cost,Output Cost\n'
    data.costs.tokens.forEach((token) => {
      csv += `${token.model},${token.input_tokens},${token.output_tokens},${token.input_cost},${token.output_cost}\n`
    })
    csv += `\nTOTAL MONTHLY COST,${data.costs.total_monthly}\n`
    return csv
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Zap className="text-blue-400" size={28} />
            <h1 className="text-4xl font-bold">Lyzr Credit Calculator</h1>
          </div>
          <p className="text-slate-400">
            Calculate credits and costs for your agentic application architecture
          </p>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.5fr] gap-6">
          {/* Left Panel - Input Section (40%) */}
          <div className="space-y-6">
            {/* Problem Statement */}
            <ProblemStatementInput
              value={problemStatement}
              onChange={setProblemStatement}
            />

            {/* Usage Parameters Card */}
            <Card className="bg-slate-800 border-slate-700">
              <CardHeader>
                <CardTitle className="text-base text-blue-400 flex items-center gap-2">
                  <Settings size={18} />
                  Usage Parameters
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <ParameterInput
                  label="Estimated Monthly Sessions"
                  value={monthlySessions}
                  onChange={setMonthlySessions}
                  min={0}
                />

                <ParameterInput
                  label="Expected KB Documents"
                  value={kbDocuments}
                  onChange={setKbDocuments}
                  min={0}
                />

                <div className="space-y-2">
                  <Label htmlFor="tokens-select" className="text-slate-300 text-sm">
                    Avg Tokens per Request
                  </Label>
                  <Select value={tokensPerRequest} onValueChange={setTokensPerRequest}>
                    <SelectTrigger
                      id="tokens-select"
                      className="bg-slate-900 border-slate-600 text-white"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-slate-900 border-slate-600">
                      <SelectItem value="1K">1K tokens</SelectItem>
                      <SelectItem value="5K">5K tokens</SelectItem>
                      <SelectItem value="10K">10K tokens</SelectItem>
                      <SelectItem value="25K">25K tokens</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-3">
                  <Label className="text-slate-300 text-sm">Model Selection</Label>
                  <RadioGroup value={modelSelection} onValueChange={setModelSelection}>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/50 cursor-pointer">
                      <RadioGroupItem value="GPT-5" id="gpt5" />
                      <Label htmlFor="gpt5" className="text-slate-300 cursor-pointer flex-1">
                        GPT-5
                      </Label>
                      <span className="text-xs text-slate-500">Most Advanced</span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/50 cursor-pointer">
                      <RadioGroupItem value="GPT-5 Mini" id="gpt5mini" />
                      <Label htmlFor="gpt5mini" className="text-slate-300 cursor-pointer flex-1">
                        GPT-5 Mini
                      </Label>
                      <span className="text-xs text-slate-500">Recommended</span>
                    </div>
                    <div className="flex items-center space-x-3 p-3 rounded-lg hover:bg-slate-700/50 cursor-pointer">
                      <RadioGroupItem value="GPT-5 Nano" id="gpt5nano" />
                      <Label htmlFor="gpt5nano" className="text-slate-300 cursor-pointer flex-1">
                        GPT-5 Nano
                      </Label>
                      <span className="text-xs text-slate-500">Most Cost-Effective</span>
                    </div>
                  </RadioGroup>
                </div>
              </CardContent>
            </Card>

            {/* Error Message */}
            {error && (
              <Card className="bg-red-900/20 border-red-700">
                <CardContent className="flex gap-3 pt-4">
                  <AlertCircle className="text-red-500 flex-shrink-0 mt-0.5" size={18} />
                  <p className="text-red-200 text-sm">{error}</p>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="space-y-2">
              <Button
                onClick={handleCalculate}
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-6"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 animate-spin" size={18} />
                    Calculating...
                  </>
                ) : (
                  <>
                    <Zap className="mr-2" size={18} />
                    Calculate Credits
                  </>
                )}
              </Button>
              <button
                onClick={handleReset}
                className="w-full text-blue-400 hover:text-blue-300 text-sm font-medium py-2 flex items-center justify-center gap-2"
              >
                <RefreshCw size={16} />
                Reset All
              </button>
            </div>
          </div>

          {/* Right Panel - Results Section (60%) */}
          <div className="space-y-6">
            {loading ? (
              <LoadingSkeleton />
            ) : result ? (
              <>
                {/* Architecture Diagram */}
                <ArchitectureDiagram agents={result.architecture.agents} />

                {/* Architecture Summary */}
                <ArchitectureSummary agents={result.architecture.agents} />

                {/* Cost Breakdown */}
                <Card className="bg-slate-800 border-slate-700">
                  <CardHeader>
                    <CardTitle className="text-base text-blue-400 flex items-center gap-2">
                      <DollarSign size={18} />
                      Cost Breakdown
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {/* Platform Costs */}
                    <CostBreakdownTable
                      title="Platform Costs"
                      headers={['Item', 'Unit Price', 'Quantity', 'Subtotal']}
                      rows={result.costs.platform.map((cost) => ({
                        'Item': cost.item,
                        'Unit Price': cost.unit_price,
                        'Quantity': cost.quantity,
                        'Subtotal': cost.subtotal,
                      }))}
                    />

                    <Separator className="bg-slate-700" />

                    {/* Token Costs */}
                    <CostBreakdownTable
                      title="Token Costs"
                      headers={[
                        'Model',
                        'Input Tokens',
                        'Output Tokens',
                        'Input Cost',
                        'Output Cost',
                      ]}
                      rows={result.costs.tokens.map((token) => ({
                        'Model': token.model,
                        'Input Tokens': token.input_tokens,
                        'Output Tokens': token.output_tokens,
                        'Input Cost': token.input_cost,
                        'Output Cost': token.output_cost,
                      }))}
                    />
                  </CardContent>
                </Card>

                {/* Total Cost */}
                <TotalCostDisplay totalMonthly={result.costs.total_monthly} />

                {/* Export Button */}
                <Button
                  onClick={handleExport}
                  className="w-full bg-slate-700 hover:bg-slate-600 text-white py-6"
                >
                  <Download className="mr-2" size={18} />
                  Export Report (CSV)
                </Button>
              </>
            ) : (
              <div className="h-full flex items-center justify-center text-center">
                <div className="space-y-4">
                  <Zap className="mx-auto text-slate-600" size={48} />
                  <div>
                    <h3 className="text-lg font-semibold text-slate-300 mb-2">
                      No Calculation Yet
                    </h3>
                    <p className="text-slate-500 max-w-xs mx-auto">
                      Fill out the form on the left and click "Calculate Credits" to see
                      your architecture design and cost breakdown.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
