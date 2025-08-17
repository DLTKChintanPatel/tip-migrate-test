import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';

export type TipUiSortableEvent = {
  model?: any,
  index?: number,
  source?: any,
  sourceList?: any,
  sourceModel?: any[],
  dropindex?: number,
  droptarget?: any,
  moved?: any,
  cancel: () => void,
  isCanceled: () => boolean,
  _isCanceled: boolean,
  received: boolean,
  previousIndex?: number,
  currentIndex?: number,
  previousContainer?: any,
  container?: any
}

type CommonCallback = (event: TipUiSortableEvent) => void

export type TipUiSortableOptions = {
   /**
    * The synchronous callback that is fired when dragging starts
    */
   start?: CommonCallback;
   /**
    * The synchronous callback that is fired when dragging stops
    */
   stop?: CommonCallback;
   /**
    * The synchronous callback that is fired when an item gets removed from the sortable container
    */
   remove?: CommonCallback;
   /**
    * The synchronous callback that is fired when an item gets added to the sortable container
    */
   receive?: CommonCallback;
   /**
    * The synchronous callback that is fired when an item's position gets changed. The ideal callback for cancelling transitions. If add/remove of element needs to be canceled then make sure to cancel from both of the container.
    */
   update?: CommonCallback;
   /**
    * If true then the sortable options will be disabled. Note that, it will not be effective on direct change, assign a new object to options instead.
    * 
    * E.g. For <tip-ui-sortable [options]="sortableOptions">
    * after loading, if we do options.disabled = true then it will not work.
    * Instead we have to do, options = {..options, disabled: true}
    */
   disabled?: boolean;
}
/**
 * This component is using jquery sortable plugins and also following quite same pattern of angular-js ui sortable.
 * 
 * Note that, all the items must have class tip-ui-sortable-item, otherwise the item will not be draggable and sorting might not behave properly
 */
@Component({
  selector: 'tip-ui-sortable',
  templateUrl: './tip-ui-sortable.component.html',
  styleUrls: ['./tip-ui-sortable.component.scss']
})
export class TipUiSortableComponent implements OnInit, AfterViewInit, OnChanges {
  /**
   * Css class for the jquery sortable container i.e the true parent container
   */
  @Input() className: string;
  /**
   * Selector of the connected sortable container, needed when elements can be swapped between two sortable element
   */
  @Input() connectWith: string;
  /**
   * TipUiSortableOptions: The options for sortable elements
   */
  @Input() options?: TipUiSortableOptions
  /**
   * Two way binding: The list that has all the items inside sortable elements that are draggable. Make sure to add class tip-ui-sortable-item to each of draggable items. Otherwise the item will not be draggable.
   */
  @Input() list: any[];
  @Output() listChange = new EventEmitter<any[]>();

  @ViewChild('sortable') sortable: ElementRef;

  itemSelector = '.tip-ui-sortable-item';
  private _cancelled = false;

  constructor() { }

  ngOnInit(): void {
  }

  ngOnChanges(changes: SimpleChanges): void {
    if(changes['list'] && !changes['list'].firstChange) {
      setTimeout(() => {
        this.refresh();
      }, 100)
    }
    if(changes['options'] && this.sortable) {
      // Angular CDK drag-drop doesn't need initialization like jQuery sortable
      this.refresh();
    }
  }

  ngAfterViewInit(): void {
    // Angular CDK drag-drop doesn't require initialization like jQuery sortable
  }

  onDrop(event: CdkDragDrop<any[]>) {
    this._cancelled = false;
    const sortableEvent = this.createSortableEvent(event);
    
    if (this.options?.start) {
      this.options.start(sortableEvent);
    }
    
    if (event.previousContainer === event.container) {
      // Internal reordering
      if (this.options?.update) {
        this.options.update(sortableEvent);
      }
      
      if (!this._cancelled) {
        moveItemInArray(this.list, event.previousIndex, event.currentIndex);
        this.listChange.emit(this.list);
      }
    } else {
      // Transfer between containers
      if (this.options?.receive) {
        this.options.receive(sortableEvent);
      }
      
      if (!this._cancelled) {
        transferArrayItem(
          event.previousContainer.data,
          event.container.data,
          event.previousIndex,
          event.currentIndex
        );
        this.listChange.emit(this.list);
      }
    }
    
    if (this.options?.stop) {
      this.options.stop(sortableEvent);
    }
  }

  createSortableEvent(event: CdkDragDrop<any[]>): TipUiSortableEvent {
    const isTransfer = event.previousContainer !== event.container;
    return {
      model: isTransfer ? event.previousContainer.data[event.previousIndex] : this.list[event.previousIndex],
      index: event.previousIndex,
      source: event.previousContainer.element.nativeElement,
      sourceList: event.previousContainer.element.nativeElement,
      sourceModel: isTransfer ? event.previousContainer.data : this.list,
      dropindex: event.currentIndex,
      droptarget: event.container.element.nativeElement,
      moved: isTransfer ? event.previousContainer.data[event.previousIndex] : undefined,
      cancel: () => { this._cancelled = true; },
      isCanceled: () => { return this._cancelled; },
      _isCanceled: this._cancelled,
      received: isTransfer,
      previousIndex: event.previousIndex,
      currentIndex: event.currentIndex,
      previousContainer: event.previousContainer,
      container: event.container
    };
  }

  refresh() {
    // No refresh needed for Angular CDK drag-drop
  }
}
