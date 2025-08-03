# 🚀 Viral Reels Factory - Setup Guide

## Overview
This n8n workflow creates a fully automated content factory that generates, produces, and publishes viral reels using GPT, Google Veo 3, and Postiz. It's designed to create CGI-style ASMR videos of glass-like objects that explode in views on TikTok, YouTube Shorts, and Instagram Reels.

## Prerequisites
- n8n instance (self-hosted or cloud)
- Google Cloud Platform account
- OpenAI API key
- Postiz account and API key
- Google Sheets with past objects data

## 🔧 Required API Keys & Credentials

### 1. OpenAI API
- **Purpose**: AI content generation (ideas and prompts)
- **Setup**: 
  - Go to [OpenAI Platform](https://platform.openai.com/api-keys)
  - Create a new API key
  - Add to n8n credentials as "OpenAI API"

### 2. Google Cloud Platform
- **Purpose**: Google Veo 3 video generation and Google Cloud Storage
- **Setup**:
  - Enable Google Veo API in Google Cloud Console
  - Create service account with necessary permissions
  - Download JSON credentials file
  - Add to n8n credentials as "Google Cloud Storage OAuth2"

### 3. Google Sheets
- **Purpose**: Reading past object data
- **Setup**:
  - Create a Google Sheet named "Past Objects"
  - Add columns: Object Name, Date Used, Performance
  - Share with your service account
  - Add to n8n credentials as "Google Sheets OAuth2"

### 4. Postiz API
- **Purpose**: Social media scheduling and publishing
- **Setup**:
  - Sign up at [Postiz](https://postiz.com)
  - Generate API key from dashboard
  - Add to n8n credentials as "Postiz API"

## 📋 Workflow Configuration

### Step 1: Import the Workflow
1. Open your n8n instance
2. Go to Workflows → Import from File
3. Upload `viral-reels-factory-workflow.json`
4. The workflow will be imported with all nodes and connections

### Step 2: Configure Credentials
Update the following credential references in the workflow:

```json
// OpenAI Chat Model node
"credentials": {
  "openAiApi": {
    "id": "your-openai-credentials-id",
    "name": "OpenAI API"
  }
}

// Google Sheets node
"credentials": {
  "googleSheetsOAuth2Api": {
    "id": "your-google-sheets-credentials-id",
    "name": "Google Sheets OAuth2"
  }
}

// Google Cloud Storage node
"credentials": {
  "googleCloudStorageOAuth2Api": {
    "id": "your-gcs-credentials-id",
    "name": "Google Cloud Storage OAuth2"
  }
}
```

### Step 3: Update API Endpoints
Replace placeholder URLs and parameters:

#### Google Veo 3 API
```json
"url": "https://api.veo.google.com/v1/videos"
"Authorization": "Bearer {{ $('GET TOKEN').item.json.access_token }}"
```

#### Video Processing API
```json
"url": "https://api.video-processing.com/convert"
"url": "https://api.video-processing.com/status/{{ $('Turn video to 9:16').item.json.job_id }}"
```

#### Postiz API
```json
"url": "https://api.postiz.com/v1/media/upload"
"url": "https://api.postiz.com/v1/integrations"
"url": "https://api.postiz.com/v1/posts/schedule"
"Authorization": "Bearer your-postiz-api-key"
```

### Step 4: Configure AI Agents

#### Idea Agent Configuration
The Idea Agent generates unique object ideas based on past data:

```javascript
// Tool function for generating ideas
function generateIdea(objectList) {
  const ideas = [
    'Crystalline glass sphere with rainbow reflections',
    'Geometric prism with holographic surfaces',
    'Floating diamond with particle effects',
    'Liquid mercury sphere with metallic sheen',
    'Fractal crystal with infinite detail',
    'Holographic cube with rotating faces',
    'Liquid metal orb with surface tension effects',
    'Crystal lattice with geometric patterns',
    'Glass teardrop with refraction effects',
    'Metallic sphere with mirror finish'
  ];
  
  // Filter out previously used objects
  const filteredIdeas = ideas.filter(idea => 
    !objectList.some(obj => obj.toLowerCase().includes(idea.toLowerCase()))
  );
  
  return filteredIdeas[Math.floor(Math.random() * filteredIdeas.length)];
}
```

#### Prompt Agent Configuration
The Prompt Agent creates optimized prompts for Google Veo 3:

```javascript
// Example prompt structure
{
  "prompt": "A stunning CGI video of a {{ idea }} in a dark void, with dramatic lighting, smooth camera movements, and ASMR-style visual effects. The object should appear to float and rotate slowly, with subtle particle effects and reflections.",
  "duration": "10",
  "aspect_ratio": "16:9"
}
```

## 🎯 Workflow Execution Flow

### Phase 1: Content Generation
1. **Manual Trigger** → Starts the workflow
2. **Get Past Objects** → Reads from Google Sheets
3. **Aggregate** → Combines data
4. **Set Object List** → Prepares for AI processing
5. **Idea Agent** → Generates unique object ideas
6. **Prompt Agent** → Creates optimized prompts

### Phase 2: Video Generation
1. **SET** → Authentication setup
2. **JWT** → Token signing
3. **GET TOKEN** → OAuth2 token retrieval
4. **Generate Video** → Google Veo 3 API call
5. **Wait** → Processing delay
6. **Fetch Status** → Status checking
7. **Switch** → Conditional routing

### Phase 3: Video Processing
1. **Convert to File** → Format conversion
2. **Upload to GCS** → Cloud storage upload
3. **Turn video to 9:16** → Aspect ratio conversion
4. **Rendering...** → Processing wait
5. **Done?!** → Status check
6. **Done?** → Completion verification
7. **Configure me** → Final configuration

### Phase 4: Publishing
1. **Download final video** → Video retrieval
2. **Upload video to Postiz** → Media upload
3. **Get Postiz integrations** → Platform availability
4. **Switch1** → Platform routing
5. **Schedule Instagram** → Social media scheduling

## 🔄 Status Polling Loops

### Video Generation Status
```json
"Wait" → "Fetch Status" → "Switch" → "Wait" (loop until completed)
```

### Video Processing Status
```json
"Done?!" → "Done?" → "Done?!" (loop until completed)
```

## 📊 Google Sheets Structure

Create a Google Sheet with the following columns:

| Column A | Column B | Column C |
|----------|----------|----------|
| Object Name | Date Used | Performance |
| Crystal Sphere | 2024-01-01 | 10K views |
| Glass Prism | 2024-01-02 | 25K views |
| Diamond Cube | 2024-01-03 | 15K views |

## 🎨 Content Optimization Tips

### Video Generation
- Use descriptive prompts with specific visual elements
- Include lighting, camera movement, and effects details
- Specify duration (10-15 seconds optimal for reels)
- Request smooth transitions and ASMR-style visuals

### Social Media Optimization
- Create engaging captions with trending hashtags
- Schedule posts during peak engagement hours
- Use platform-specific aspect ratios
- Include call-to-actions in descriptions

## 🚨 Troubleshooting

### Common Issues

1. **Authentication Errors**
   - Verify API keys are correct
   - Check credential permissions
   - Ensure OAuth2 scopes are properly set

2. **Video Generation Failures**
   - Review prompt quality and length
   - Check Google Veo API quotas
   - Verify account billing status

3. **Upload Failures**
   - Check file size limits
   - Verify storage bucket permissions
   - Ensure proper file format

4. **Scheduling Issues**
   - Verify Postiz account status
   - Check social media platform connections
   - Review posting permissions

### Debug Mode
Enable debug mode in n8n to see detailed execution logs:
1. Go to Settings → Workflows
2. Enable "Debug Mode"
3. Run workflow and check execution logs

## 📈 Performance Monitoring

### Key Metrics to Track
- Video generation success rate
- Processing time per video
- Social media engagement rates
- Revenue per video
- Platform-specific performance

### Analytics Setup
- Connect Google Analytics for website traffic
- Use social media platform analytics
- Monitor Postiz dashboard for posting success
- Track revenue from affiliate links

## 🔒 Security Considerations

1. **API Key Management**
   - Use environment variables for sensitive data
   - Rotate API keys regularly
   - Monitor API usage for anomalies

2. **Data Privacy**
   - Ensure GDPR compliance for user data
   - Implement proper data retention policies
   - Secure storage of generated content

3. **Access Control**
   - Limit workflow access to authorized users
   - Implement audit logging
   - Regular security reviews

## 🚀 Scaling the System

### Horizontal Scaling
- Deploy multiple n8n instances
- Use load balancers for distribution
- Implement queue systems for video processing

### Vertical Scaling
- Upgrade server resources
- Optimize workflow efficiency
- Implement caching strategies

### Content Scaling
- Increase video generation frequency
- Add more social media platforms
- Implement A/B testing for content optimization

## 💰 Monetization Strategies

### Direct Revenue
- TikTok Creator Fund
- YouTube Shorts bonus program
- Instagram Reels bonus

### Indirect Revenue
- Affiliate marketing links
- Digital product sales
- Brand partnerships
- Service offerings

### System Licensing
- Sell the workflow as a service
- Create automation agency
- License the system to other creators

## 📞 Support & Maintenance

### Regular Maintenance
- Update API integrations monthly
- Review and optimize prompts quarterly
- Monitor and adjust posting schedules
- Update content strategies based on trends

### Backup Procedures
- Export workflow configurations regularly
- Backup Google Sheets data
- Store generated content securely
- Maintain system documentation

---

## 🎉 Getting Started

1. **Import the workflow** using the provided JSON file
2. **Configure all credentials** as outlined above
3. **Set up Google Sheets** with past object data
4. **Test the workflow** with a single execution
5. **Monitor performance** and adjust as needed
6. **Scale up** gradually based on results

This system is designed to be fully automated once configured. Monitor the first few executions closely, then let it run on autopilot for consistent viral content generation!

For additional support or customization, refer to the n8n documentation or reach out to the community forums.