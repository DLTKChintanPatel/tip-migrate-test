import { AfterViewInit, Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';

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
  _isCanceled: false,
  received: boolean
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
    styleUrls: ['./tip-ui-sortable.component.scss'],
    standalone: false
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
      this.initializeSortable();
    }
  }

  ngAfterViewInit(): void {
    this.initializeSortable();
  }

  initializeSortable() {
    const jqSortable = $(this.sortable.nativeElement) as any;
    jqSortable.sortable({
      helper: 'clone',
      connectWith: this.connectWith,
      items: this.itemSelector,
      stop: this.stopCallback.bind(this),
      start: this.startCallback.bind(this),
      update: this.updateCallback.bind(this),
      remove: this.removeCallback.bind(this),
      receive: this.receiveCallback.bind(this),
      disabled: this.options ? this.options.disabled: false
    });
  }

  receiveCallback(e, ui) {
    if(this.options && this.options.receive) {
      this.options.receive(ui.item.sortable);
    }
    ui.item.sortable.received = true;
  }

  startCallback(e, ui) {
    const index = this.getItemIndex(ui.item);
    ui.item.sortable = {
      model: this.list[index],
      index: index,
      source: this.sortable.nativeElement,
      sourceList: ui.item.parent(),
      sourceModel: this.list,
      cancel: function () {
        ui.item.sortable._isCanceled = true;
      },
      isCanceled: function () {
        return ui.item.sortable._isCanceled;
      },
      _isCanceled: false
    }
    if(this.options && this.options.start) {
      this.options.start(ui.item.sortable);
    }
  }

  updateCallback(e, ui) {
    if(this.options && this.options.update) {
      this.options.update(ui.item.sortable);
    }
    if (!ui.item.sortable.received) {
      ui.item.sortable.dropindex = this.getItemIndex(ui.item);
      ui.item.sortable.droptarget = ui.item.parent().closest('.tip-ui-sortable-container');
      this.cancelSorting();
    } else if (!ui.item.sortable.isCanceled()) {
      this.list.splice(
        ui.item.sortable.dropindex,
        0,
        ui.item.sortable.moved
      );
      this.listChange.emit(this.list);
    }
  }

  stopCallback(e, ui) {
    if(this.options && this.options.stop) {
      this.options.stop(ui.item.sortable);
    }
    const wasMoved =
      'dropindex' in ui.item.sortable &&
      !ui.item.sortable.isCanceled();

    if (wasMoved && !ui.item.sortable.received) {
      this.list.splice(
        ui.item.sortable.dropindex,
        0,
        this.list.splice(ui.item.sortable.index, 1)[0]
      );
      this.listChange.emit(this.list);
    }
  }

  removeCallback(e, ui) {
    if(this.options && this.options.remove) {
      this.options.remove(ui.item.sortable);
    }
    if (!('dropindex' in ui.item.sortable)) {
      this.cancelSorting();
      ui.item.sortable.cancel();
    }
    
    if (!ui.item.sortable.isCanceled()) {
      ui.item.sortable.moved = this.list.splice(
        ui.item.sortable.index,
        1
      )[0];
      this.listChange.emit(this.list);
    }
  }

  cancelSorting() {
    ($(this.sortable.nativeElement) as any).sortable('cancel');
  }

  refresh() {
    if(this.sortable) {
      ($(this.sortable.nativeElement) as any).sortable('refresh');
    }
  }

  getItemIndex(item) {
    return item
      .parent()
      .find(this.itemSelector)
      .index(item);
  }
}
