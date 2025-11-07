# Package Dependencies - Angular 18 Migration

## Required NPM Packages

After migrating to Angular 18, you'll need to install the following packages:

### Core Angular Dependencies
```json
{
  "@angular/animations": "^18.0.0",
  "@angular/common": "^18.0.0",
  "@angular/compiler": "^18.0.0",
  "@angular/core": "^18.0.0",
  "@angular/forms": "^18.0.0",
  "@angular/platform-browser": "^18.0.0",
  "@angular/platform-browser-dynamic": "^18.0.0",
  "@angular/router": "^18.0.0",
  "rxjs": "^7.8.0",
  "tslib": "^2.3.0",
  "zone.js": "^0.14.0"
}
```

### Additional Dependencies
```json
{
  "marked": "^9.0.0",  // For markdown rendering in articles
  "typescript": "~5.4.0"
}
```

### Dev Dependencies
```json
{
  "@angular-devkit/build-angular": "^18.0.0",
  "@angular/cli": "^18.0.0",
  "@angular/compiler-cli": "^18.0.0",
  "@types/marked": "^5.0.0",
  "@types/node": "^20.0.0"
}
```

## Installation

Run the following command to install all dependencies:

```bash
npm install
```

Or install individually:

```bash
npm install @angular/core@^18.0.0 @angular/common@^18.0.0 @angular/router@^18.0.0
npm install marked@^9.0.0
npm install --save-dev @types/marked@^5.0.0
```

## TypeScript Configuration

Ensure your `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "target": "ES2022",
    "module": "ES2022",
    "lib": ["ES2022", "DOM"],
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "moduleResolution": "node"
  }
}
```

