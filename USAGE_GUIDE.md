# Lyzr Credit Calculator - Usage Guide

## Quick Start

The application is fully functional and ready to use. Navigate to `http://localhost:3333` to access the Credit Calculator.

## Application Features

### 1. Problem Statement Input (Left Panel)
- Enter a detailed description of your agentic application requirements
- Maximum 2000 characters
- Real-time character count
- Examples:
  - "Customer support chatbot with FAQ knowledge base"
  - "Multi-agent system for document processing and analysis"
  - "Conversational AI for HR operations with escalation"

### 2. Usage Parameters

#### Estimated Monthly Sessions
- Default: 5000
- Use +/- buttons to adjust by 100
- Or type directly into the field
- Represents expected user interactions per month

#### Expected KB Documents
- Default: 10
- Use +/- buttons to adjust by 1
- Or type directly into the field
- Number of documents in your knowledge base

#### Avg Tokens per Request
- Options: 1K, 5K (default), 10K, 25K
- Drop-down selector
- Affects token cost calculations
- Select based on typical request complexity

#### Model Selection
- **GPT-5** - Most Advanced, highest cost
- **GPT-5 Mini** - Recommended, balanced cost/performance
- **GPT-5 Nano** - Most Cost-Effective, fastest

### 3. Calculate Button
- Click to generate architecture and cost breakdown
- Shows loading state with spinner
- Takes ~1.5 seconds to process
- Displays results on the right panel

### 4. Reset Link
- Clears all inputs to default values
- Removes any previous calculation results
- Useful for starting fresh calculations

---

## Results Panel (Right Side)

### Architecture Diagram
- Visual representation of your agent architecture
- Color-coded by type:
  - **Blue boxes** = Manager Agent (coordinates other agents)
  - **Purple boxes** = Sub-Agents (perform specific tasks)
  - **Cyan boxes** = Independent Agents (run autonomously)
- Shows agent counts on badges below each box

### Architecture Summary Table
- Lists all agents in your architecture
- Columns:
  - **Component Type** - agent/manager/sub-agent/independent
  - **Name** - agent name
  - **Count** - number of instances
  - **Description** - what the agent does

### Cost Breakdown

#### Platform Costs Table
- Shows fixed platform charges
- Columns: Item, Unit Price, Quantity, Subtotal
- Items include:
  - Agent Orchestration (per agent)
  - Knowledge Base Integration (per 100 docs)
  - Monthly Base Fee (fixed)

#### Token Costs Table
- Shows LLM usage costs
- Columns: Model, Input Tokens, Output Tokens, Input Cost, Output Cost
- Automatically calculated based on:
  - Model selection and pricing
  - Monthly sessions
  - Average tokens per request

### Total Monthly Cost
- Large display showing estimated monthly cost
- Based on platform costs + token costs
- Updated with each calculation

### Export Button
- Downloads calculation as CSV file
- Filename: `credit-calculation.csv`
- Includes all architecture and cost data
- Format suitable for spreadsheets

---

## Sample Calculations

### Scenario 1: Simple Support Bot (Default)
**Input:**
- Problem: "Customer support chatbot with FAQ knowledge base and ticket escalation to Slack"
- Sessions: 5000/month
- KB Documents: 10
- Tokens: 5K
- Model: GPT-5 Mini

**Expected Output:**
- Agents: Manager Agent (1), Support Sub-Agent (2), KB Agent (1), Analytics Agent (1)
- Architecture Type: Hierarchical with sub-agents
- Estimated Monthly Cost: ~$550-650

### Scenario 2: Large-Scale System
**Input:**
- Problem: "Enterprise-wide AI system for HR operations with multiple processing agents and escalation paths"
- Sessions: 50000/month
- KB Documents: 500
- Tokens: 10K
- Model: GPT-5

**Expected Output:**
- Agents: More manager and sub-agents
- Higher platform costs (more agents + more KB integration)
- Higher token costs (more sessions × tokens)
- Estimated Monthly Cost: ~$2500-4000

### Scenario 3: Minimal Setup
**Input:**
- Problem: "Simple Q&A chatbot"
- Sessions: 100/month
- KB Documents: 5
- Tokens: 1K
- Model: GPT-5 Nano

**Expected Output:**
- Agents: Minimal architecture
- Lower platform costs
- Lower token costs
- Estimated Monthly Cost: ~$200-250

---

## How Costs Are Calculated

### Platform Costs
1. **Agent Orchestration**: $99 per agent × number of agents
2. **KB Integration**: $49 × (documents ÷ 100, rounded up)
3. **Monthly Base Fee**: $199 (fixed)

### Token Costs
1. Parse selected token size (1K, 5K, 10K, or 25K)
2. Estimate input tokens: 40% of (sessions × tokens per request)
3. Estimate output tokens: 60% of (sessions × tokens per request)
4. Apply model pricing:
   - **GPT-5**: $0.0015/input, $0.002/output
   - **GPT-5 Mini**: $0.00015/input, $0.0002/output (Recommended)
   - **GPT-5 Nano**: $0.00005/input, $0.0001/output

### Total
**Total = Platform Costs + Token Costs**

---

## Architecture Logic

The system intelligently designs architecture based on:

### Complexity Factors
1. **Problem Description Keywords**
   - "escalat..." → Adds sub-agents for tier handling
   - "multiple" → Adds more agents for distribution

2. **Scale Indicators**
   - Sessions > 10000 → More sub-agents needed
   - KB Documents > 100 → Larger integration costs

3. **Intelligent Defaults**
   - Simple use cases → Manager + 1 independent agent
   - Complex cases → Manager + 2-3 sub-agents + analytics agent
   - Large scale → Full hierarchical architecture

---

## UI/UX Features

### Dark Theme
- Charcoal background (#2B3E50)
- Electric blue accents (#3B82F6)
- Easy on the eyes for extended use
- Professional appearance

### Responsive Design
- **Desktop**: Full two-column layout (input 40%, results 60%)
- **Tablet**: Stacked layout
- **Mobile**: Optimized single column
- All features accessible on any device

### Interactive Elements
- Hover effects on tables and buttons
- Loading skeleton during processing
- Clear error messages if validation fails
- Smooth transitions and animations

### Accessibility
- Clear labels on all inputs
- Meaningful button text
- Error messages in accessible format
- Proper semantic HTML structure

---

## Keyboard Shortcuts (Future)
Currently not implemented, but planned:
- `Ctrl+Enter` / `Cmd+Enter` - Calculate
- `Ctrl+R` / `Cmd+R` - Reset (follows browser default)
- `Ctrl+E` / `Cmd+E` - Export

---

## Error Handling

### Input Validation
- Empty problem statement → "Please enter a problem statement"
- Network error → "Failed to calculate credits"
- Invalid values → Prevented at input level

### Error Display
- Red error card appears below parameters
- Clear message explaining what went wrong
- Can dismiss by clicking Calculate again or resetting

---

## Tips for Best Results

1. **Detailed Problem Statements**
   - More specific descriptions → Better architecture design
   - Include use cases and requirements
   - Mention any escalation or routing needs

2. **Realistic Parameters**
   - Base sessions on actual expected usage
   - Account for peak loads in your estimate
   - Use average token size, not maximum

3. **Model Selection**
   - Start with GPT-5 Mini (recommended)
   - Switch to GPT-5 for complex reasoning needs
   - Use GPT-5 Nano if cost is critical

4. **Export Data**
   - Download calculations for records
   - Share with stakeholders for approval
   - Track cost variations over time

---

## Current Status

- ✅ Full UI implementation
- ✅ Mock calculation engine (realistic data)
- ✅ CSV export functionality
- ✅ Dark theme with blue accents
- ✅ Responsive design
- ✅ Error handling
- ✅ Loading states
- ⏳ Real Lyzr Agent integration (ready for agent API)

---

## Next Steps for Production

1. Replace mock calculations with real Lyzr Agent API
2. Add user authentication (if required)
3. Implement result caching/history
4. Add cost comparison tools
5. Generate PDF reports (in addition to CSV)
6. Integrate with billing system
7. Add analytics tracking

---

## Support & Integration

For integrating with the Lyzr Agent API, see:
- `API_INTEGRATION_GUIDE.ts` - Technical integration details
- `COMPONENT_ARCHITECTURE.md` - Code structure documentation

Questions? Check the inline comments in `/app/project/app/page.tsx`
