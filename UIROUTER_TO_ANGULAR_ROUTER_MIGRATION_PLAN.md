# UIRouter to Angular Native Router Migration Plan

## Executive Summary

**Objective**: Migrate from @uirouter/angular to Angular 20 native router
**Scope**: 6,381 UIRouter references across 1,752 state files
**Timeline**: 4-phase systematic migration
**Constraint**: ZERO band-aid solutions or legacy peer deps

## Critical Requirements

### 🚫 PROHIBITED PRACTICES
- **NO** `--legacy-peer-deps` usage
- **NO** `--force` npm installations  
- **NO** dependency version downgrades to resolve conflicts
- **NO** temporary/partial solutions
- **ALL** changes must be production-ready and permanent

### ✅ MANDATORY STANDARDS
- **CLEAN** dependency resolution without conflicts
- **PROPER** semantic versioning alignment
- **VERIFIED** build success at each phase gate
- **TESTED** functionality before phase completion

## Phase 1: Foundation Analysis and Preparation

### Agent Objectives
1. **Complete UIRouter Inventory**
   - Scan all 1,752 state definition files
   - Document every @uirouter import pattern
   - Map state hierarchies and dependencies
   - Identify complex routing logic requiring special handling

2. **Angular Router Capability Assessment**
   - Document Angular 20 router features vs UIRouter features
   - Identify migration patterns for common UIRouter patterns
   - Create conversion templates for agents to follow
   - Establish testing procedures for each component type

3. **Dependency Resolution Strategy**
   - Remove @uirouter/angular completely from package.json
   - Verify no other packages depend on UIRouter
   - Ensure all Angular packages align to 20.1.7
   - Clean npm cache and reinstall dependencies

### Phase 1 Success Criteria
- [ ] Complete inventory of all UIRouter usage documented
- [ ] Clean dependency tree with no peer dependency conflicts
- [ ] npm install completes without --legacy-peer-deps
- [ ] TypeScript compilation succeeds
- [ ] Base conversion patterns documented for agents

### Phase 1 Rollback Procedure
- Restore original package.json with UIRouter dependencies
- Restore node_modules from backup
- Verify original application functionality

## Phase 2: Core Infrastructure Migration

### Agent Objectives
1. **Base Controller Migration**
   - Convert BaseComponentController (27,443+ lines) from UIRouter patterns
   - Replace $state service with Angular Router service
   - Convert state transition logic to Angular navigation
   - Maintain backward compatibility during transition

2. **Module System Conversion**
   - Convert UIRouter state definitions to Angular route configurations
   - Replace state-based module loading with Angular lazy loading
   - Update imports across all affected modules
   - Preserve nested routing hierarchies

3. **Service Layer Updates**
   - Replace UIRouter state service dependencies
   - Convert programmatic navigation calls (1,222 instances)
   - Update URL parameter handling
   - Maintain existing API contracts

### Phase 2 Success Criteria
- [ ] BaseComponentController fully migrated and tested
- [ ] All state definitions converted to Angular routes
- [ ] No UIRouter service dependencies remain
- [ ] Core application builds successfully
- [ ] Basic navigation functionality verified

### Phase 2 Rollback Procedure
- Revert BaseComponentController changes
- Restore UIRouter state definitions
- Restore UIRouter service imports
- Verify core functionality restored

## Phase 3: Component Migration and Integration

### Agent Objectives
1. **Component-Level Migration**
   - Process all 1,752 state-dependent components
   - Convert state-based navigation to router navigation
   - Update component lifecycle hooks if needed
   - Replace UIRouter-specific directives

2. **Template and HTML Updates**
   - Replace ui-sref with routerLink
   - Convert ui-view to router-outlet
   - Update template conditional logic based on routing
   - Preserve existing UI/UX behavior

3. **Integration Testing**
   - Test each converted component individually
   - Verify nested routing still functions
   - Confirm URL patterns match original behavior
   - Validate state preservation across navigation

### Phase 3 Success Criteria
- [ ] All 1,752 components successfully migrated
- [ ] No ui-sref or ui-view references remain
- [ ] All navigation paths function correctly
- [ ] URL patterns match original application
- [ ] No TypeScript compilation errors

### Phase 3 Rollback Procedure
- Revert component-level changes in batches
- Restore UIRouter template directives
- Restore component routing logic
- Verify component functionality

## Phase 4: Optimization and Validation

### Agent Objectives
1. **Performance Optimization**
   - Implement Angular router guards for access control
   - Optimize lazy loading strategies
   - Remove unused UIRouter code completely
   - Clean up any remaining UIRouter imports

2. **Comprehensive Testing**
   - End-to-end navigation testing
   - Performance regression testing
   - Memory usage validation
   - Production build verification

3. **Documentation and Cleanup**
   - Update developer documentation
   - Remove UIRouter dependencies completely
   - Clean up any temporary migration code
   - Verify no UIRouter traces remain

### Phase 4 Success Criteria
- [ ] Zero UIRouter references in entire codebase
- [ ] Production build completes successfully
- [ ] All navigation functionality verified
- [ ] Performance meets or exceeds original metrics
- [ ] Documentation updated for new routing approach

### Phase 4 Rollback Procedure
- Full application rollback to Phase 0 state
- Restore complete UIRouter implementation
- Verify full application functionality
- Document rollback lessons learned

## Agent Execution Guidelines

### For Each Phase
1. **MANDATORY**: Verify current branch and backup state before starting
2. **REQUIRED**: Run incremental builds after every 50 file changes
3. **CRITICAL**: Test basic navigation after every major component migration
4. **ESSENTIAL**: Document any unexpected issues or blockers immediately

### Dependency Management Rules
- **ALWAYS** use standard npm install (never --legacy-peer-deps)
- **VERIFY** package.json alignment with node_modules after installs
- **CONFIRM** no peer dependency warnings before proceeding
- **VALIDATE** TypeScript compilation after dependency changes

### Quality Gates
- **Gate 1**: Clean dependency installation
- **Gate 2**: Core infrastructure migration complete
- **Gate 3**: All components migrated successfully  
- **Gate 4**: Production build and deployment ready

### Emergency Procedures
- **STOP CONDITION**: If any phase gate fails, halt and escalate
- **ROLLBACK TRIGGER**: Any critical functionality loss
- **ESCALATION PATH**: Document specific failure and await instructions

## Risk Mitigation

### High-Risk Areas
1. **BaseComponentController**: 27k+ lines of UIRouter logic
2. **Nested State Hierarchies**: Complex parent-child relationships
3. **Programmatic Navigation**: 1,222 instances of $state.go() calls
4. **State Parameters**: URL parameter handling and state data

### Mitigation Strategies
- **Incremental Migration**: Never more than 100 files per commit
- **Parallel Testing**: Maintain original functionality verification
- **Branch Protection**: All changes on feature branches with reviews
- **Performance Monitoring**: Track build times and runtime performance

## Success Metrics

### Technical Metrics
- **Build Time**: Must not exceed current 4-5 minute baseline
- **Bundle Size**: Must not increase beyond current production bundles
- **Memory Usage**: Build process must complete within available memory
- **Performance**: Navigation speed must match or exceed current

### Functional Metrics
- **Navigation**: All routing paths must function identically
- **State Management**: Application state preservation maintained
- **URL Patterns**: All existing URLs continue to work
- **User Experience**: No visible changes to end-user functionality

---

**Status**: Ready for Agent Execution
**Created**: August 17, 2025
**Phase**: Pre-Migration Planning Complete