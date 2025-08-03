# 🚀 Viral Reels Factory

A fully automated content factory built with n8n and powered by cutting-edge AI.

🎬 This system generates, produces, and publishes viral reels automatically using GPT, Google Veo 3, and Postiz.

It's designed to create CGI-style ASMR videos of glass-like objects that explode in views on TikTok, YouTube Shorts, and Instagram Reels.

## 🧠 What does it actually do?

- ✅ Reads a list of previously used objects from Google Sheets
- ✅ Uses GPT to generate new, unique and visually stunning objects
- ✅ Creates optimized artistic prompts for Google Veo 3
- ✅ Generates fully CGI videos in the cloud
- ✅ Auto-converts them to vertical 9:16 format
- ✅ Uploads to Google Cloud Storage
- ✅ Schedules and publishes them across platforms using Postiz

All of this happens inside a single n8n workflow, fully automated and built to scale — no manual work required.

## 💸 How does it make you money?

- 🎯 These reels consistently get thousands or millions of views thanks to their visual appeal
- 💰 Monetize with TikTok Creator Fund, YouTube Shorts bonus, or brand deals
- 🔗 Add affiliate links, digital products or services to your bio
- 🏢 Sell the system as a service or build your own automation agency

## 🎯 Key benefits:

- ✅ No filming or editing required
- ✅ No need to show your face
- ✅ No tech skills needed — it's plug & play
- ✅ Set it up once — it runs on autopilot 24/7

## 🔓 Get your own viral content machine

Start growing audiences, generating revenue, and building digital assets — with the potential to earn $10,000/month or more, completely automated.

## 📁 Project Structure

```
viral-reels-factory/
├── viral-reels-factory-workflow.json    # Main n8n workflow
├── SETUP_GUIDE.md                       # Comprehensive setup instructions
├── sample_google_sheet.csv              # Sample data for Google Sheets
├── environment_variables.env            # Environment variables template
└── README.md                           # This file
```

## 🚀 Quick Start

### 1. Prerequisites
- n8n instance (self-hosted or cloud)
- Google Cloud Platform account
- OpenAI API key
- Postiz account and API key

### 2. Import the Workflow
1. Open your n8n instance
2. Go to Workflows → Import from File
3. Upload `viral-reels-factory-workflow.json`

### 3. Configure Credentials
Follow the detailed setup guide in `SETUP_GUIDE.md` to configure:
- OpenAI API credentials
- Google Cloud Platform credentials
- Google Sheets credentials
- Postiz API credentials

### 4. Set Up Data Sources
- Import `sample_google_sheet.csv` into Google Sheets
- Configure the sheet ID in your workflow

### 5. Test and Deploy
- Run a test execution
- Monitor the results
- Scale up gradually

## 🛠️ Built with n8n

If you know what that means, you already see the power. If not — this is your chance to harness it.

### Key Technologies
- **n8n**: Workflow automation platform
- **OpenAI GPT-4**: AI content generation
- **Google Veo 3**: Video generation
- **Google Cloud Storage**: File storage
- **Postiz**: Social media scheduling
- **Google Sheets**: Data management

## 📊 Workflow Overview

The workflow consists of four main phases:

### Phase 1: Content Generation
- Manual trigger initiates the process
- Reads past object data from Google Sheets
- AI agents generate unique ideas and prompts

### Phase 2: Video Generation
- Authenticates with Google Cloud
- Generates videos using Google Veo 3
- Polls for completion status

### Phase 3: Video Processing
- Converts videos to proper format
- Uploads to cloud storage
- Converts to 9:16 aspect ratio

### Phase 4: Publishing
- Downloads processed videos
- Uploads to Postiz
- Schedules posts across platforms

## 🔧 Configuration

### Environment Variables
Copy `environment_variables.env` to `.env` and configure:
- API keys and credentials
- Workflow parameters
- Security settings
- Monitoring options

### Google Sheets Setup
Use `sample_google_sheet.csv` as a template for your past objects database.

## 📈 Performance & Scaling

### Monitoring
- Track video generation success rates
- Monitor social media engagement
- Analyze revenue performance
- Optimize based on data

### Scaling Strategies
- Horizontal scaling with multiple n8n instances
- Vertical scaling with increased resources
- Content scaling with more platforms

## 🔒 Security & Compliance

- Secure API key management
- GDPR compliance for data handling
- Regular security audits
- Backup and recovery procedures

## 💰 Monetization

### Direct Revenue Streams
- TikTok Creator Fund
- YouTube Shorts bonus program
- Instagram Reels bonus

### Indirect Revenue
- Affiliate marketing
- Digital product sales
- Brand partnerships
- Service offerings

## 🆘 Support

### Documentation
- `SETUP_GUIDE.md`: Comprehensive setup instructions
- n8n documentation: [docs.n8n.io](https://docs.n8n.io)
- Community forums: [community.n8n.io](https://community.n8n.io)

### Troubleshooting
Common issues and solutions are covered in the setup guide.

## 📄 License

This project is provided as-is for educational and commercial use.

## 🤝 Contributing

Feel free to submit issues, feature requests, or pull requests to improve the system.

---

## 🎉 Ready to Start?

1. **Import the workflow** using the provided JSON file
2. **Follow the setup guide** to configure all credentials
3. **Test the system** with a single execution
4. **Scale up** gradually based on results
5. **Monitor and optimize** for maximum performance

This system is designed to be fully automated once configured. Monitor the first few executions closely, then let it run on autopilot for consistent viral content generation!

**Start building your viral content empire today! 🚀**
