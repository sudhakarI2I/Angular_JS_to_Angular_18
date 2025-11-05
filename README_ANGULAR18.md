# Conduit - Angular 18 Implementation

This is the Angular 18 migration of the RealWorld example app (Conduit), originally built with AngularJS.

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Make sure all required packages are installed (see `PACKAGE_DEPENDENCIES.md`)

3. Start the development server:
```bash
ng serve
# or
npm start
```

4. Navigate to `http://localhost:4200/`

## 📁 Project Structure

```
src/
├── app/
│   ├── environments/       # Environment configuration
│   ├── models/             # TypeScript interfaces
│   ├── services/           # Injectable services
│   ├── interceptors/       # HTTP interceptors
│   ├── guards/             # Route guards
│   ├── resolvers/          # Route resolvers
│   ├── directives/         # Custom directives
│   ├── components/         # Shared components
│   ├── layout/             # Layout components
│   ├── home/               # Home page
│   ├── auth/               # Authentication
│   ├── article/            # Article detail
│   ├── editor/             # Article editor
│   ├── profile/            # User profile
│   ├── settings/           # User settings
│   ├── app.component.ts    # Root component
│   ├── app.config.ts       # App configuration
│   └── app.routes.ts       # Route configuration
├── assets/                 # Static assets
├── index.html              # Main HTML file
└── main.ts                 # Application entry point
```

## 🏗️ Architecture

### Standalone Components
All components use Angular's standalone architecture - no NgModules required.

### Services
All services are provided in root and use RxJS Observables for async operations.

### Routing
- Lazy-loaded routes for better performance
- Route guards for authentication
- Route resolvers for data pre-loading

### Type Safety
Full TypeScript support with interfaces for all data models.

## 🔑 Key Features

- **Authentication**: JWT-based auth with login/register
- **Articles**: CRUD operations for articles
- **Comments**: Add/delete comments on articles
- **Favorites**: Favorite/unfavorite articles
- **Follow**: Follow/unfollow users
- **Profile**: User profiles with articles and favorites
- **Settings**: User account settings
- **Tags**: Article tagging system

## 📚 API

The app connects to the RealWorld API:
- Production: `https://conduit.productionready.io/api`
- Configure in `src/app/environments/environment.ts`

## 🛠️ Development

### Build

```bash
ng build
```

### Production Build

```bash
ng build --configuration production
```

### Run Tests

```bash
ng test
```

## 🔄 Migration from AngularJS

This application was migrated from AngularJS 1.5+. See:
- `MIGRATION_GUIDE.md` for detailed migration patterns
- `MIGRATION_STATUS.md` for migration completion status

## 📖 Additional Resources

- [Angular Documentation](https://angular.io/docs)
- [RealWorld Example Apps](https://github.com/gothinkster/realworld)
- [Angular Router](https://angular.io/guide/router)
- [RxJS Documentation](https://rxjs.dev/)

## 📝 License

MIT

