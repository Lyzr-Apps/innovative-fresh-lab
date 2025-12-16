# Lyzr Credit Calculator - Quick Reference

## File Locations

| File | Purpose |
|------|---------|
| `/app/project/app/page.tsx` | Main UI with all components (731 lines) |
| `/app/project/app/api/calculate/route.ts` | POST endpoint for calculations (181 lines) |
| `/app/project/app/layout.tsx` | Root layout (updated metadata) |
| `/app/project/app/globals.css` | Dark theme with blue accents |
| `/app/project/API_INTEGRATION_GUIDE.ts` | Agent integration instructions |
| `/app/project/COMPONENT_ARCHITECTURE.md` | Component structure & hierarchy |
| `/app/project/USAGE_GUIDE.md` | Complete user documentation |

## Key Code Sections

### Page State
```typescript
const [problemStatement, setProblemStatement] = useState(defaultValue)
const [monthlySessions, setMonthlySessions] = useState(5000)
const [kbDocuments, setKbDocuments] = useState(10)
const [tokensPerRequest, setTokensPerRequest] = useState('5K')
const [modelSelection, setModelSelection] = useState('GPT-5 Mini')
const [loading, setLoading] = useState(false)
const [result, setResult] = useState<CalculationResult | null>(null)
const [error, setError] = useState<string | null>(null)
```

### API Endpoint
```
POST /api/calculate
Content-Type: application/json

{
  "problem_statement": string,
  "monthly_sessions": number,
  "kb_documents": number,
  "tokens_per_request": "1K" | "5K" | "10K" | "25K",
  "model_selection": "GPT-5" | "GPT-5 Mini" | "GPT-5 Nano"
}
```

### Expected Response
```typescript
{
  architecture: {
    agents: Array<{
      type: 'manager' | 'sub_agent' | 'independent'
      name: string
      count: number
      description: string
    }>
  }
  costs: {
    platform: Array<{ item, unit_price, quantity, subtotal }>
    tokens: Array<{ model, input_tokens, output_tokens, input_cost, output_cost }>
    total_monthly: number
  }
}
```

## Component Tree

```
CreditsCalculatorPage (main)
├── ProblemStatementInput
├── ParameterInput (×2)
├── ModelSelection (inline)
├── ArchitectureDiagram
├── ArchitectureSummary
├── CostBreakdownTable (×2)
├── TotalCostDisplay
└── LoadingSkeleton
```

## UI Layout

```
┌────────────────────────────────────────────────┐
│  Header: "Lyzr Credit Calculator"              │
├─────────────────────┬──────────────────────────┤
│ INPUT PANEL (40%)   │  RESULTS PANEL (60%)     │
│                     │                          │
│ • Problem Stmt      │ • Architecture Diagram   │
│ • Parameters        │ • Summary Table          │
│ • Calculate Button  │ • Cost Breakdown         │
│ • Reset Link        │ • Total Cost             │
│                     │ • Export Button          │
└─────────────────────┴──────────────────────────┘
```

## Styling Reference

**Dark Theme Colors:**
- Background: `bg-slate-800`, `bg-slate-900`
- Blue Accent: `text-blue-400`, `bg-blue-500`, `border-blue-500`
- Text: `text-white`, `text-slate-300`
- Borders: `border-slate-700`

**Agent Type Colors:**
- Manager: `bg-blue-500`
- Sub-Agent: `bg-purple-500`
- Independent: `bg-cyan-500`

## Components List

### From shadcn/ui
- Button
- Card (CardContent, CardHeader, CardTitle, CardDescription, CardFooter)
- Input
- Label
- Select (SelectContent, SelectItem, SelectTrigger, SelectValue)
- Table (TableBody, TableCell, TableHead, TableHeader, TableRow)
- RadioGroup (RadioGroupItem)
- Textarea
- Separator
- Badge

### From lucide-react
- Zap, Settings, GitBranch, DollarSign
- Plus, Minus, Download, RefreshCw
- Loader2, AlertCircle

## Functionality Quick Summary

| Feature | Status | Notes |
|---------|--------|-------|
| Problem Statement Input | ✅ | 8 rows, 2000 char limit, counter |
| Monthly Sessions Input | ✅ | Default 5000, +/- buttons |
| KB Documents Input | ✅ | Default 10, +/- buttons |
| Tokens Selection | ✅ | Dropdown: 1K, 5K, 10K, 25K |
| Model Selection | ✅ | Radio: GPT-5, Mini (default), Nano |
| Calculate Button | ✅ | Shows loading state |
| Architecture Diagram | ✅ | Color-coded, visual layout |
| Summary Table | ✅ | All agent details |
| Platform Costs | ✅ | Dynamic calculation |
| Token Costs | ✅ | Model-based pricing |
| Total Display | ✅ | Large, prominent |
| Export CSV | ✅ | Downloads file |
| Reset Function | ✅ | Clears all inputs |
| Error Display | ✅ | User-friendly messages |
| Loading State | ✅ | Skeleton animation |
| Responsive Design | ✅ | 40/60 layout, mobile friendly |

## Default Values

```typescript
problemStatement: 'Customer support chatbot with FAQ knowledge base and ticket escalation to Slack'
monthlySessions: 5000
kbDocuments: 10
tokensPerRequest: '5K'
modelSelection: 'GPT-5 Mini'
```

## Cost Calculation Formula

```
Total Monthly Cost = Platform Costs + Token Costs

Platform Costs =
  (99 × number of agents) +
  (49 × ceil(kb_documents / 100)) +
  199

Token Costs =
  (input_tokens × model_input_price / 1000) +
  (output_tokens × model_output_price / 1000)

Input Tokens = sessions × tokens_per_request × 0.4
Output Tokens = sessions × tokens_per_request × 0.6
```

## Integration Ready

To integrate with Lyzr Agent:
1. Get Agent ID from Agent Creator
2. Update `/app/project/app/api/calculate/route.ts`
3. Replace `generateMockCalculation()` with agent API call
4. Parse agent response into `CalculationResult` format
5. Return to frontend

See `API_INTEGRATION_GUIDE.ts` for details.

## Common Tasks

**Add a new input field:**
```tsx
<ParameterInput
  label="Your Label"
  value={state}
  onChange={setState}
  min={0}
/>
```

**Add a cost table:**
```tsx
<CostBreakdownTable
  title="Your Title"
  headers={['Col1', 'Col2']}
  rows={data}
/>
```

**Update model pricing:**
In `/app/project/app/api/calculate/route.ts`, line ~24:
```typescript
const modelPricing: Record<string, { input: number; output: number }> = {
  'GPT-5': { input: 0.0015, output: 0.002 },
  // Update these values
}
```

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Responsive from 320px (mobile) to 4K
- Dark mode by default
- No IE11 support

## Performance
- Lightweight: 0 external API calls (until agent integration)
- Calculation: ~1.5 seconds (simulated)
- Bundle size: Minimal (Next.js optimized)

## Deployment
- Ready for production
- No environment variables required (until agent integration)
- Static exports supported (if needed)
- Works with Vercel, Netlify, or self-hosted
