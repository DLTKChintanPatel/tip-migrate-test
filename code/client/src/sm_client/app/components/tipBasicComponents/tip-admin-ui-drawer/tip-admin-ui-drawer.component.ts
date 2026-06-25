import { Component, EventEmitter, Input, OnInit, Output, input } from "@angular/core";
import { TipQaUiElement } from '../tip-qa-ui/tip-qa-ui.types';
import { TipUiSortableOptions } from '../tip-ui-sortable/tip-ui-sortable.component';
import { TipUiSortableComponent } from '../tip-ui-sortable/tip-ui-sortable.component';
// MIGRATION: Changed from TipQaUiComponent to TipQaUiSignalComponent
import { TipQaUiSignalComponent } from '../tip-qa-ui-signal/tip-qa-ui.component';
import { CommonModule } from '@angular/common';

export type HandleClickedEvent = { "showPanel": boolean }

@Component({
  selector: 'tip-admin-ui-drawer',
  templateUrl: './tip-admin-ui-drawer.component.html',
  styleUrls: ['./tip-admin-ui-drawer.component.scss'],
  standalone: true,
  imports: [CommonModule, TipUiSortableComponent, TipQaUiSignalComponent]
})
export class TipAdminUiDrawerComponent implements OnInit {
  @Input() elementsArray: TipQaUiElement[] = [];
  lang = input<any>();
  @Input() isVisible: boolean;
  @Input() connectWith: string;
  @Input() sortableOptions: TipUiSortableOptions;
  @Input() refreshDataSource: number;
  @Output() onHandleClicked = new EventEmitter<HandleClickedEvent>();
  @Output() elementsArrayChange = new EventEmitter<TipQaUiElement[]>();

  showPanel: boolean = true;
  constructor() { }

  ngOnInit(): void {
  }

  onClickAnchor() {
    this.showPanel = !this.showPanel;
    this.handleClicked();
  }

  handleClicked() {
      if (this.onHandleClicked) {
          this.onHandleClicked.emit({ "showPanel": this.showPanel });
      }
  }

  // Change size based on Admin UI Pan open/close
  handleAdminUIPaneOpenClose(parentId: string, panShowHide: boolean) {
      $("#openCloseAdminPaneAnchor").on('click', function () {
          if (panShowHide) {
              panShowHide = false;
              $("#" + parentId).css("width", "100%");
          } else {
              panShowHide = true;
              $("#" + parentId).css("width", "100%").css("width", "-=240px");
          }
      });
  }
}// Missing CommonModule export
