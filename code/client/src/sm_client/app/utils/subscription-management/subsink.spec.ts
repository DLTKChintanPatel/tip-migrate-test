import { TestBed, ComponentFixture } from '@angular/core/testing';
import { Component, ChangeDetectionStrategy, ChangeDetectorRef, OnInit, OnDestroy } from '@angular/core';
import { Observable, Subscription, interval, of, Subject } from 'rxjs';
import { take } from 'rxjs/operators';
import { SubSink } from './subsink';
import { BaseResourceComponent } from './baseResourceComponent';

// Create a test mock service
class TestService {
  private countSubject = new Subject<number>();
  
  public emitValue(value: number): void {
    this.countSubject.next(value);
  }
  
  public getCountObservable(): Observable<number> {
    return this.countSubject.asObservable();
  }
  
  public getDataObservable(): Observable<string> {
    return of('test data');
  }
}

// Create a test component that uses SubSink directly
@Component({
  selector: 'test-subsink-component',
  template: '<div>Count: {{count}}</div>',
  changeDetection: ChangeDetectionStrategy.OnPush
})
class TestSubSinkComponent implements OnInit, OnDestroy {
  private subs = new SubSink();
  count: number = 0;
  
  constructor(
    private testService: TestService,
    private cdr: ChangeDetectorRef
  ) {}
  
  ngOnInit(): void {
    this.subs.add(
      this.testService.getCountObservable().subscribe(count => {
        this.count = count;
        this.cdr.detectChanges();
      })
    );
  }
  
  ngOnDestroy(): void {
    this.subs.unsubscribe();
  }
}

// Create a test component that extends BaseResourceComponent
@Component({
  selector: 'test-base-resource-component',
  template: '<div>Count: {{count}}</div><div>Data: {{data}}</div>',
  changeDetection: ChangeDetectionStrategy.OnPush
})
class TestBaseResourceComponent extends BaseResourceComponent implements OnInit, OnDestroy {
  count: number = 0;
  data: string = '';
  timerExecuted: boolean = false;
  
  constructor(
    private testService: TestService,
    protected override cdr: ChangeDetectorRef
  ) {
    super(cdr);
  }
  
  ngOnInit(): void {
    super.ngOnInit();
    
    // Create managed subscription
    this.createManagedSubscription(
      this.testService.getCountObservable(),
      count => {
        this.count = count;
        this.detectChanges();
      }
    );
    
    // Create another managed subscription
    this.createManagedSubscription(
      this.testService.getDataObservable(),
      data => {
        this.data = data;
        this.detectChanges();
      }
    );
    
    // Create managed timeout
    this.createManagedTimeout(() => {
      this.timerExecuted = true;
      this.detectChanges();
    }, 100);
  }
  
  override ngOnDestroy(): void {
    super.ngOnDestroy();
  }
}

describe('SubSink', () => {
  it('should create a SubSink instance', () => {
    const subsink = new SubSink();
    expect(subsink).toBeTruthy();
  });
  
  it('should add and unsubscribe from subscriptions', () => {
    const subsink = new SubSink();
    const subscription1 = new Subscription();
    const subscription2 = new Subscription();
    
    // Create spies
    spyOn(subscription1, 'unsubscribe').and.callThrough();
    spyOn(subscription2, 'unsubscribe').and.callThrough();
    
    // Add subscriptions
    subsink.add(subscription1, subscription2);
    
    // Unsubscribe from all
    subsink.unsubscribe();
    
    // Verify unsubscribe was called
    expect(subscription1.unsubscribe).toHaveBeenCalled();
    expect(subscription2.unsubscribe).toHaveBeenCalled();
  });
  
  it('should return the number of tracked subscriptions', () => {
    const subsink = new SubSink();
    const subscription1 = new Subscription();
    const subscription2 = new Subscription();
    
    // Add subscriptions
    subsink.add(subscription1, subscription2);
    
    // Check length
    expect(subsink.length).toBe(2);
    
    // Unsubscribe from all
    subsink.unsubscribe();
    
    // Length should be 0 after unsubscribe
    expect(subsink.length).toBe(0);
  });
});

describe('TestSubSinkComponent', () => {
  let component: TestSubSinkComponent;
  let fixture: ComponentFixture<TestSubSinkComponent>;
  let testService: TestService;
  
  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TestSubSinkComponent],
      providers: [TestService]
    });
    
    fixture = TestBed.createComponent(TestSubSinkComponent);
    component = fixture.componentInstance;
    testService = TestBed.inject(TestService);
  });
  
  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
  
  it('should update count when service emits values', () => {
    fixture.detectChanges(); // Initialize component
    
    // Emit a value
    testService.emitValue(42);
    
    // Check that the component updated
    expect(component.count).toBe(42);
  });
  
  it('should unsubscribe when component is destroyed', () => {
    // Initialize component
    fixture.detectChanges();
    
    // Create spy on SubSink.unsubscribe
    const spy = spyOn<any>(component['subs'], 'unsubscribe').and.callThrough();
    
    // Destroy component
    fixture.destroy();
    
    // Verify unsubscribe was called
    expect(spy).toHaveBeenCalled();
    
    // Emit a value after destruction
    testService.emitValue(99);
    
    // Count should not update
    expect(component.count).not.toBe(99);
  });
});

describe('BaseResourceComponent', () => {
  let component: TestBaseResourceComponent;
  let fixture: ComponentFixture<TestBaseResourceComponent>;
  let testService: TestService;
  
  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [TestBaseResourceComponent],
      providers: [TestService]
    });
    
    fixture = TestBed.createComponent(TestBaseResourceComponent);
    component = fixture.componentInstance;
    testService = TestBed.inject(TestService);
  });
  
  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
  
  it('should update count when service emits values', () => {
    fixture.detectChanges(); // Initialize component
    
    // Emit a value
    testService.emitValue(42);
    
    // Check that the component updated
    expect(component.count).toBe(42);
  });
  
  it('should execute managed timeout', (done) => {
    fixture.detectChanges(); // Initialize component
    
    // Wait for timeout to execute
    setTimeout(() => {
      expect(component.timerExecuted).toBe(true);
      done();
    }, 200);
  });
  
  it('should unsubscribe from all resources when component is destroyed', () => {
    // Initialize component
    fixture.detectChanges();
    
    // Create spies
    const subsSpy = spyOn<any>(component.subscriptions, 'unsubscribe').and.callThrough();
    const cleanupSpy = spyOn<any>(component, 'cleanupResources').and.callThrough();
    
    // Destroy component
    fixture.destroy();
    
    // Verify methods were called
    expect(subsSpy).toHaveBeenCalled();
    expect(cleanupSpy).toHaveBeenCalled();
    
    // Emit a value after destruction
    testService.emitValue(99);
    
    // Count should not update
    expect(component.count).not.toBe(99);
  });
  
  it('should set isComponentDestroyed flag on destruction', () => {
    // Initialize component
    fixture.detectChanges();
    
    // Check initial flag value
    expect(component.isComponentDestroyed).toBe(false);
    
    // Destroy component
    fixture.destroy();
    
    // Check flag after destruction
    expect(component.isComponentDestroyed).toBe(true);
  });
});