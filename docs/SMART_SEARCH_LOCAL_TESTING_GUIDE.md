# Smart Search Local Testing Guide

## Quick Start - Test on Your Local Environment

Follow these steps to test the Smart Search NLS feature on your local machine:

### Step 1: Database Setup
```bash
# Navigate to the TIP directory
cd /Users/shakunvohra/IdeaProjects/tiptest/TIP

# Run the main database migration script
./run_simple_sql.sh "$(cat database/migrations/V2__Smart_Search_Integration_Enhancements.sql)"

# Verify the setup with the test script
./run_simple_sql.sh "$(cat database/migrations/test_smart_search_api_integration.sql)"
```

### Step 2: Backend Configuration
1. **Set Environment Variables:**
```bash
export AZURE_OPENAI_KEY="your-azure-openai-api-key"
export AZURE_OPENAI_ENDPOINT="https://your-resource.openai.azure.com/"
export AZURE_OPENAI_DEPLOYMENT="your-deployment-name"
export SPRING_PROFILES_ACTIVE="development"
```

2. **Update application-development.properties:**
Location: `code/server/config/application-development.properties`
```properties
# Verify these settings are configured:
ai.azure.key=${AZURE_OPENAI_KEY}
ai.azure.endpoint=${AZURE_OPENAI_ENDPOINT}
ai.azure.deployment=${AZURE_OPENAI_DEPLOYMENT}
nls.security.rateLimit.requestsPerMinute=20
```

### Step 3: Start the Backend Server
```bash
# Navigate to server directory
cd code/server

# Build and run the application
mvn clean package -DskipTests
java -jar target/tip-smart-search.jar --spring.profiles.active=development
```

**Expected Output:** Server should start on port 8080 with Smart Search endpoints available.

### Step 4: Frontend Setup
```bash
# Navigate to client directory
cd code/client

# Install dependencies
npm install

# Build for development
ng build --configuration=development

# Serve the application
ng serve
```

**Expected Output:** Angular dev server should start on port 4200.

### Step 5: Test the Integration

#### A. Test Backend API Directly
```bash
# Health check
curl http://localhost:8080/api/smartsearch/health

# Test search endpoint
curl -X POST http://localhost:8080/api/smartsearch/search \
  -H "Content-Type: application/json" \
  -d '{
    "question": "Show me high priority NCs created last week",
    "moduleType": "NC"
  }'

# Get supported modules
curl http://localhost:8080/api/smartsearch/modules

# Get example queries
curl http://localhost:8080/api/smartsearch/examples/NC
```

#### B. Test Frontend Component
1. **Open Browser:** Navigate to `http://localhost:4200`

2. **Find Smart Search Component:** Look for modules that have integrated the smart search component:
   - Nonconformance (NC) module
   - Inspection (IP) module
   - Document Management (DM) module

3. **Test Queries:** Try these example queries:
   - "Show all high priority NCs created last week"
   - "Find NCs assigned to me with status NEW"
   - "What NCs are there for part number A12345?"

### Step 6: Module-Specific Testing

#### NC Module Integration
Location: `code/client/src/sm_client/app/components/nonconformance/`

1. Navigate to the NC module in your browser
2. Look for the Smart Search component above the existing query builder
3. Test natural language queries
4. Verify results are displayed in the existing NC grid

### Step 7: Verify Configuration Files

Check these key files are in place:
- `code/server/TipQAServices/src/main/java/com/tiptech/tipqaservices/service/SmartSearchService.java`
- `code/server/TipQAWeb/src/main/java/com/tiptech/api/smartsearch/SmartSearchController.java`
- `code/client/src/sm_client/app/components/smart-search/smart-search.component.ts`
- `code/client/src/sm_client/app/components/smart-search/smart-search.service.ts`

### Step 8: Common Issues & Solutions

#### Database Connection Issues
```bash
# Test database connectivity
./run_simple_sql.sh "SELECT 1 as test_connection"

# Check if NLS tables exist
./run_simple_sql.sh "SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES WHERE TABLE_NAME LIKE 'nls_%'"
```

#### Azure OpenAI Connection Issues
```bash
# Test Azure OpenAI connection
curl -H "api-key: $AZURE_OPENAI_KEY" \
  "$AZURE_OPENAI_ENDPOINT/openai/deployments/$AZURE_OPENAI_DEPLOYMENT/chat/completions?api-version=2023-05-15"
```

#### Frontend Build Issues
```bash
# Clear node modules and reinstall
rm -rf node_modules package-lock.json
npm install
ng build --configuration=development
```

### Step 9: Verify Expected Behavior

**Smart Search Should:**
1. Accept natural language queries up to 500 characters
2. Show example queries specific to each module
3. Display recent query history
4. Return structured query parameters that integrate with existing TIP query builders
5. Show loading indicators during processing
6. Handle errors gracefully with user-friendly messages

**Integration Should:**
1. Work seamlessly with existing module functionality
2. Not break any existing queries or features
3. Provide results in the same format as manual queries
4. Cache identical queries for 24 hours

### Step 10: Performance Testing

Run these tests to verify performance:
```bash
# Load test with concurrent requests
for i in {1..10}; do
  curl -X POST http://localhost:8080/api/smartsearch/search \
    -H "Content-Type: application/json" \
    -d '{"question":"Show high priority NCs","moduleType":"NC"}' &
done
wait
```

### Quick Validation Checklist

- [ ] Database migration scripts executed successfully
- [ ] Backend server starts without errors
- [ ] Frontend builds and serves successfully
- [ ] Health check endpoint returns OK
- [ ] Smart search API responds to test queries
- [ ] Frontend component displays and accepts input
- [ ] Natural language queries return proper results
- [ ] Integration with existing modules works
- [ ] Error handling displays user-friendly messages
- [ ] Caching works (identical queries return faster)

**Success Criteria:** If all items in the checklist pass, your Smart Search NLS feature is working correctly on your local environment and ready for team testing.

### Next Steps for Team Deployment

Once local testing is successful:
1. Deploy to staging environment using the full deployment guide
2. Run comprehensive integration tests
3. Perform user acceptance testing
4. Deploy to production with monitoring