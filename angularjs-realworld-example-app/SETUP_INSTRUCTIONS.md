# Angular CLI Setup Instructions

## 📋 Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (comes with Node.js)

## 🚀 Setup Steps

### 1. Install Angular CLI Globally

```bash
npm install -g @angular/cli@^18.0.0
```

### 2. Update package.json

Replace your current `package.json` with the Angular 18 version:

**Option A: Manual Update**
- Copy contents from `package.angular18.json` to `package.json`

**Option B: Merge Dependencies**
- Keep your existing package.json and add the Angular 18 dependencies from `package.angular18.json`

### 3. Install Dependencies

```bash
npm install
```

This will install all required packages including:
- Angular 18 core packages
- RxJS
- TypeScript
- Marked (for markdown rendering)
- All dev dependencies

### 4. Verify Configuration

The following configuration files have been created:
- ✅ `angular.json` - Angular CLI configuration
- ✅ `tsconfig.json` - TypeScript compiler configuration
- ✅ `tsconfig.app.json` - App-specific TypeScript config
- ✅ `tsconfig.spec.json` - Test-specific TypeScript config
- ✅ `src/styles.css` - Global styles
- ✅ `src/index.html` - Updated for Angular 18

### 5. Start Development Server

```bash
npm start
# or
ng serve
```

The application will be available at `http://localhost:4200/`

### 6. Build for Production

```bash
npm run build:prod
# or
ng build --configuration production
```

## 📁 Project Structure

```
.
├── angular.json              # Angular CLI configuration
├── tsconfig.json            # TypeScript configuration
├── tsconfig.app.json        # App TypeScript config
├── tsconfig.spec.json       # Test TypeScript config
├── package.json             # Dependencies
├── src/
│   ├── index.html           # Main HTML file
│   ├── main.ts              # Application entry point
│   ├── styles.css           # Global styles
│   └── app/                 # Application source
│       ├── app.component.ts
│       ├── app.config.ts
│       ├── app.routes.ts
│       └── ...              # All components, services, etc.
└── public/                  # Static assets
```

## 🔧 Configuration Details

### angular.json
- **Project Name**: `conduit-angular18`
- **Build Output**: `dist/conduit-angular18`
- **Source Root**: `src`
- **Default Build**: Production (optimized)
- **Development Server**: Port 4200

### TypeScript Configuration
- **Target**: ES2022
- **Module**: ES2022
- **Strict Mode**: Enabled
- **Decorators**: Enabled (for Angular)

### Build Configurations

#### Development
- Source maps enabled
- Optimizations disabled
- Named chunks for debugging

#### Production
- Source maps disabled
- Full optimizations
- Output hashing for cache busting
- AOT compilation

## 🐛 Troubleshooting

### Issue: Module not found errors
**Solution**: Run `npm install` again to ensure all dependencies are installed

### Issue: TypeScript errors
**Solution**: 
1. Check that `tsconfig.json` is in the root directory
2. Verify TypeScript version: `npm list typescript`
3. Should be version 5.4.x

### Issue: Build errors
**Solution**:
1. Clear Angular cache: `rm -rf .angular`
2. Delete node_modules: `rm -rf node_modules`
3. Reinstall: `npm install`
4. Try building again: `ng build`

### Issue: Port 4200 already in use
**Solution**: 
```bash
ng serve --port 4201
```

### Issue: Marked library not found
**Solution**:
```bash
npm install marked@^9.0.0
npm install --save-dev @types/marked@^5.0.0
```

## 📚 Additional Commands

### Development
```bash
# Start dev server with live reload
ng serve

# Watch mode (rebuild on changes)
npm run watch

# Serve with specific port
ng serve --port 4201
```

### Building
```bash
# Development build
ng build

# Production build
ng build --configuration production

# Build with stats
ng build --stats-json
```

### Testing
```bash
# Run unit tests
ng test

# Run tests with coverage
ng test --code-coverage
```

## ✅ Verification Checklist

After setup, verify:
- [ ] Angular CLI is installed: `ng version`
- [ ] Dependencies installed: `npm list --depth=0`
- [ ] Development server starts: `npm start`
- [ ] Application loads in browser
- [ ] No console errors
- [ ] Build works: `npm run build`

## 🎯 Next Steps

1. **Test the Application**: Navigate through all routes
2. **Verify API Connection**: Check that API calls work
3. **Test Authentication**: Try login/register
4. **Check Features**: Test articles, comments, profiles
5. **Optimize**: Review build output and optimize if needed

## 📖 Resources

- [Angular CLI Documentation](https://angular.io/cli)
- [Angular Documentation](https://angular.io/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)

## 💡 Tips

1. **Use Angular DevTools**: Install the Angular DevTools browser extension
2. **Enable Source Maps**: Already enabled in development mode
3. **Hot Reload**: Changes auto-reload in development mode
4. **Production Build**: Always test production builds before deploying
5. **Lazy Loading**: Routes are already configured for lazy loading

