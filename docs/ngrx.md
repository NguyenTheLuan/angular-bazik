```mermaid
graph TD
    A["Component Dispatches<br/>loadTemperature()"] --> B["NgRx Store Receives Action"]

    B --> C["STEP 1: Reducer Pipeline<br/>(ALWAYS FIRST)"]
    B --> D["STEP 2: Effects Pipeline<br/>(RUNS PARALLEL)"]

    C --> E["Reducer Checks<br/>on(loadTemperature, ...)"]
    E --> F["✅ MATCH FOUND!<br/>Set loading: true"]
    F --> G["State Updated<br/>{loading: true}"]
    G --> H["Selector Notifies<br/>Component sees loading"]

    D --> I["Effect Checks<br/>ofType(loadTemperature)"]
    I --> J["✅ MATCH FOUND!<br/>Start HTTP call"]
    J --> K["HTTP Response"]
    K --> L["Dispatch loadTemperatureSuccess"]

    L --> M["Back to Store"]
    M --> N["Reducer Handles Success<br/>on(loadTemperatureSuccess, ...)"]
    N --> O["Final State Update<br/>{data: newTemp, loading: false}"]
    O --> P["Selector Notifies Again<br/>Component gets final data"]

    subgraph "SYNCHRONOUS FLOW"
        C
        E
        F
        G
        H
    end

    subgraph "ASYNCHRONOUS FLOW"
        D
        I
        J
        K
        L
        M
        N
        O
        P
    end
```
