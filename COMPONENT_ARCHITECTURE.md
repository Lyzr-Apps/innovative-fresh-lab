# Lyzr Credit Calculator - Component Architecture

## Overview
The application is built as a **single-page application** with all components defined inline in `/app/page.tsx`. This follows the architectural requirements and ensures optimal code organization.

## Component Hierarchy

### Main Component
**CreditsCalculatorPage** - Root component managing application state

### Sub-Components

#### Input Panel Components (Left Side - 40%)

1. **ProblemStatementInput**
   - Props: `value: string`, `onChange: (value: string) => void`
   - Features:
     - 8-row textarea
     - 2000 character limit
     - Real-time character count indicator
     - Dark theme styling

2. **ParameterInput**
   - Props: `label: string`, `value: number`, `onChange: (value: number) => void`, `min?: number`, `max?: number`
   - Features:
     - Increment/decrement buttons
     - Direct numeric input
     - Min/max validation
     - Used for: Monthly Sessions, KB Documents

3. **Model Selection Card**
   - Integrated into main component
   - Radio group selection
   - Three options: GPT-5, GPT-5 Mini (recommended), GPT-5 Nano
   - Visual labels showing differentiation

#### Results Panel Components (Right Side - 60%)

4. **ArchitectureDiagram**
   - Props: `agents: Array<{ type: string; name: string; count: number }>`
   - Features:
     - Visual representation of agent architecture
     - Color-coded by type:
       - Blue: Manager Agent
       - Purple: Sub-Agents
       - Cyan: Independent Agents
     - Responsive layout showing relationships
     - Badge counts for each agent type

5. **ArchitectureSummary**
   - Props: `agents: Array<{ type: string; name: string; count: number; description: string }>`
   - Features:
     - HTML table showing all agents
     - Columns: Component Type, Name, Count, Description
     - Hover effects on rows
     - Monospace font for counts

6. **CostBreakdownTable**
   - Props: `title: string`, `headers: string[]`, `rows: Array<Record<string, string | number>>`, `className?: string`
   - Features:
     - Generic table component
     - Auto-formats currency values
     - Right-aligns numeric values
     - Used for: Platform Costs, Token Costs

7. **TotalCostDisplay**
   - Props: `totalMonthly: number`
   - Features:
     - Large, prominent cost display
     - Gradient background
     - Blue accent color
     - Monthly/annual context

8. **LoadingSkeleton**
   - Simple loading state
   - Animated pulse effect
   - Shows while calculation is in progress

## State Management

```typescript
// Main page state
const [problemStatement, setProblemStatement] = useState(string)
const [monthlySessions, setMonthlySessions] = useState(number)
const [kbDocuments, setKbDocuments] = useState(number)
const [tokensPerRequest, setTokensPerRequest] = useState(string)
const [modelSelection, setModelSelection] = useState(string)
const [loading, setLoading] = useState(boolean)
const [result, setResult] = useState<CalculationResult | null>
const [error, setError] = useState<string | null>
```

## Event Handlers

- **handleCalculate()** - Validates input, calls `/api/calculate`, updates result state
- **handleReset()** - Resets all state to default values
- **handleExport()** - Generates CSV from calculation result

## Data Types

```typescript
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
```

## Styling Approach

- **Tailwind CSS** - Primary styling framework
- **Dark Theme** - Charcoal base (#1F2937 equivalent) with electric blue accents (#3B82F6)
- **shadcn/ui Components** - Pre-styled accessible components
- **Color Classes**:
  - `bg-slate-800`, `bg-slate-900` - Dark backgrounds
  - `text-blue-400`, `text-blue-500` - Blue accents
  - `text-white`, `text-slate-300` - Text colors
  - `border-slate-700` - Border colors

## Layout Strategy

```
┌─────────────────────────────────────┐
│         Header + Subheader          │
├────────────────┬────────────────────┤
│                │                    │
│   Input Panel  │   Results Panel    │
│   (40% width)  │   (60% width)      │
│                │                    │
│ • Problem      │ • Architecture Diagram
│ • Parameters   │ • Summary Table
│ • Buttons      │ • Cost Tables
│                │ • Total Display
│                │ • Export Button
│                │                    │
└────────────────┴────────────────────┘
```

## Responsive Design

- **Desktop (lg)**: Full two-column layout (40/60 split)
- **Tablet/Mobile**: Stacked single column layout (grid-cols-1)
- Maintains functionality and readability at all screen sizes

## Dark Theme Implementation

All components follow the dark theme:
- Dark card backgrounds (`bg-slate-800`, `bg-slate-900`)
- Blue accent colors for headers and important elements (`text-blue-400`)
- High contrast text (`text-white`, `text-slate-300`)
- Subtle borders (`border-slate-700`)

## No External Component Files

All components are defined inline in `app/page.tsx` to:
- Simplify the codebase structure
- Avoid import path issues
- Make the code easy to understand at a glance
- Enable easy modifications and testing

This follows the requirement: **"Define ALL components inline in page.tsx - no separate component files!"**

## Icons Used (lucide-react)

- Zap - Main app icon
- Settings - Parameters section
- GitBranch - Architecture diagram
- DollarSign - Cost breakdown
- Plus/Minus - Parameter increment/decrement
- Download - Export functionality
- RefreshCw - Reset button
- Loader2 - Loading state
- AlertCircle - Error messages
- ChevronDown/ChevronUp - Unused but available
- X, Check - Available for future use

## Export Functionality

The `handleExport()` function generates a CSV file containing:
1. Architecture Summary table
2. Platform Costs table
3. Token Costs table
4. Total Monthly Cost

File is downloaded as `credit-calculation.csv`

## Error Handling

- Input validation on problem statement
- Try-catch block around API call
- User-friendly error messages displayed in error card
- Prevents calculation if validation fails

## API Integration Point

The component calls `/api/calculate` endpoint with:
```json
{
  "problem_statement": string,
  "monthly_sessions": number,
  "kb_documents": number,
  "tokens_per_request": string,
  "model_selection": string
}
```

Currently returns mock data from the server. Ready for agent integration.
