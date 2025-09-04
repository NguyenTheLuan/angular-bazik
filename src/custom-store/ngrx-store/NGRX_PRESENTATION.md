# NgRx Flow - Simple Presentation

## What is NgRx?

**Predictable state management for Angular applications**

- ✅ Single source of truth
- ✅ Unidirectional data flow
- ✅ Time-travel debugging
- ✅ Scalable architecture

---

## The Flow (Visual)

```
👤 USER CLICKS → 📤 ACTION → ⚡ EFFECT → 🌐 API → ✅ SUCCESS → 🔄 REDUCER → 📊 STATE → 🖥️ UI UPDATE
```

---

## 5 Core Parts

### 1. **Actions** 📤

_"What happened?"_

- Button clicked
- Data requested
- API responded

### 2. **Effects** ⚡

_"Handle side effects"_

- API calls
- Logging
- External services

### 3. **Reducers** 🔄

_"How state changes"_

- Pure functions
- Old state + Action = New state
- Never mutate existing state

### 4. **State** 📊

_"Single source of truth"_

- Central data store
- Immutable
- Observable

### 5. **Selectors** 🎯

_"Get specific data"_

- Extract pieces of state
- Computed values
- Performance optimized

---

## Example: Temperature Update

### Step 1: User Action

```
🔥 User clicks "Increase Temperature" button
```

### Step 2: Dispatch Action

```
📤 Component dispatches "updateTemperature" action
```

### Step 3: Effect Triggered

```
⚡ Effect catches action → Makes API call
```

### Step 4: API Response

```
🌐 Backend returns new temperature data
```

### Step 5: Success Action

```
✅ Effect dispatches "updateTemperatureSuccess"
```

### Step 6: State Updated

```
🔄 Reducer updates state with new data
```

### Step 7: UI Updates

```
🖥️ Component automatically shows new temperature
```

---

## Why NgRx?

### ❌ Without NgRx

- Components talk directly to services
- State scattered everywhere
- Hard to debug
- Data sync issues

### ✅ With NgRx

- Predictable flow
- Centralized state
- Time-travel debugging
- Easy testing

---

## Common Mistake: Infinite Loop

### ❌ Wrong Way

```
Effect listens to "updateTemperature"
→ Makes API call
→ Dispatches "updateTemperature" again
→ INFINITE LOOP! 🔄🔄🔄
```

### ✅ Right Way

```
Effect listens to "updateTemperature"
→ Makes API call
→ Dispatches "updateTemperatureSuccess"
→ STOPS ✋
```

---

## Benefits Summary

### 🎯 **Predictable**

Every change follows same pattern

### 🐛 **Debuggable**

See exactly what happened when

### 🧪 **Testable**

Each part tested independently

### 📈 **Scalable**

Easy to add new features

### ⚡ **Performance**

Optimized change detection

---

## NgRx vs Singleton Service

| Aspect             | Singleton Service | NgRx Store |
| ------------------ | ----------------- | ---------- |
| **Complexity**     | Simple            | More setup |
| **Debugging**      | Console logs      | DevTools   |
| **Testing**        | Harder            | Easier     |
| **Scalability**    | Limited           | Excellent  |
| **Performance**    | Good              | Better     |
| **Learning Curve** | Easy              | Steep      |

---

## When to Use NgRx?

### ✅ **Use NgRx When:**

- Complex state management
- Multiple components share data
- Need time-travel debugging
- Large team development
- Performance critical

### ❌ **Don't Use NgRx When:**

- Simple applications
- Prototype/MVP
- Small team
- Quick development needed

---

## Key Takeaways

1. **One-way data flow** keeps things predictable
2. **Actions describe events**, not commands
3. **Effects handle side effects**, not components
4. **Reducers are pure functions**
5. **State is immutable**
6. **Never dispatch same action from its effect**

---

## Demo Comparison

### Singleton Store

```
- Direct service injection
- Manual state management
- Simple but limited
```

### NgRx Store

```
- Action-based updates
- Automatic state management
- Complex but powerful
```

**Same UI, Different Architecture!**
