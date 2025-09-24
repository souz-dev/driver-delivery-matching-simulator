# Driver-Delivery Matching Simulator

A serverless application that matches drivers with delivery shipments based on proximity and driver availability.

## 🚀 Features

- **Smart Matching Algorithm**: Matches drivers to shipments based on shortest distance
- **Tie-Breaking Logic**: When distances are equal, selects driver with fewer completed deliveries
- **Serverless Architecture**: Built with AWS Lambda and Serverless Framework
- **TypeScript Support**: Full TypeScript implementation with type safety
- **S3 Integration**: Stores matching results in AWS S3

## 📋 Prerequisites

- **Node.js** 18+ installed
- **AWS CLI** configured with appropriate credentials
- **Serverless Framework** v4
- **npm** or **yarn** package manager

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd shippify-matching
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Serverless CLI globally** (if not already installed)
   ```bash
   npm install -g serverless
   ```

## ⚙️ Configuration

1. **AWS Credentials**: Ensure your AWS CLI is configured or set environment variables:
   ```bash
   aws configure
   # or
   export AWS_ACCESS_KEY_ID=your-access-key
   export AWS_SECRET_ACCESS_KEY=your-secret-key
   export AWS_DEFAULT_REGION=sa-east-1
   ```

2. **Serverless Org** (optional): Update the `org` field in `serverless.yml` if using Serverless Dashboard

## 🚀 Deployment

Deploy to AWS:

```bash
# Deploy to dev stage (default)
serverless deploy

# Deploy to specific stage
serverless deploy --stage prod
```

## 📡 API Usage

### Endpoint
```
POST https://<api-id>.execute-api.sa-east-1.amazonaws.com/matching
```

### Request Body
```json
{
  "drivers": [
    {
      "id": "driver1",
      "lat": -23.5505,
      "lng": -46.6333,
      "deliveriesCompleted": 5
    }
  ],
  "shipments": [
    {
      "id": "shipment1",
      "lat": -23.5489,
      "lng": -46.6388
    }
  ]
}
```

### Response
```json
{
  "assignments": [
    {
      "shipmentId": "shipment1",
      "driverId": "driver1",
      "distanceKm": 0.75
    }
  ],
  "unassignedShipments": [],
  "unassignedDrivers": []
}
```

## 🧪 Local Development

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Local Invocation
```bash
# Invoke function locally
serverless invoke local -f matching -p test/sample-data.json
```

### Offline Development
```bash
# Install serverless-offline plugin
npm install --save-dev serverless-offline

# Add to serverless.yml plugins
# plugins:
#   - serverless-offline

# Start offline server
serverless offline
```

## 📁 Project Structure

```
├── src/
│   ├── controllers/         # API controllers
│   ├── entities/           # Data models
│   ├── interfaces/         # TypeScript interfaces
│   ├── providers/          # External service providers
│   ├── services/           # Business logic
│   ├── utils/              # Utility functions
│   └── handler.ts          # Lambda entry point
├── test/                   # Test files
├── serverless.yml          # Serverless configuration
└── package.json
```

## 🔧 Environment Variables

- `BUCKET_NAME`: S3 bucket name (auto-generated)
- `PUBLIC_REGION`: AWS region (default: sa-east-1)

## 🏗️ Architecture

The application uses:
- **AWS Lambda**: Serverless function execution
- **API Gateway**: HTTP API endpoints
- **S3**: Storage for results and data
- **TypeScript**: Type-safe development
- **ESBuild**: Fast bundling (built-in with Serverless v4)

## 📝 Matching Algorithm

1. For each shipment, find the closest available driver(s)
2. If multiple drivers are equidistant (within EPS tolerance), select the one with fewer completed deliveries
3. Remove assigned driver from available pool
4. Sort final assignments by distance

## 🚨 Troubleshooting

### Common Issues

1. **Access Denied Error**: Check IAM permissions for S3 bucket access
2. **Handler Not Found**: Ensure handler path in `serverless.yml` matches your file structure
3. **Plugin Conflicts**: Remove `serverless-esbuild` plugin as Serverless v4 has built-in ESBuild support

### Debug Mode
```bash
serverless deploy --debug
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests
5. Run tests and ensure they pass
6. Submit a pull request

## 📄 License

This project is licensed under the MIT License.