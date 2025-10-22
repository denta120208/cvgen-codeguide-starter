flowchart TD
    A[User opens app] --> B[Sign up or Sign in]
    B --> C{User authenticated}
    C -->|Yes| D[Redirect to Dashboard]
    C -->|No| B
    D --> E[Fill Personal Info Form]
    D --> F[Fill Education Form]
    D --> G[Fill Work Experience Form]
    D --> H[Fill Skills Form]
    D --> I[Review CV Sections]
    I --> J[Save CV Data]
    J --> K[Generate PDF]
    K --> L[Download CV]