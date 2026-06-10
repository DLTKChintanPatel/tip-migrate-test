import { Component, Input, OnInit, input } from "@angular/core";
import { hideModal } from 'src/sm_client/app/utils/htmlComponentUtils';
import { TipDxListHelper } from '../abstracts/tip-dx-list-helper';
import * as lodash from 'lodash';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'tip-list-common-config',
  templateUrl: './tip-list-common-config.component.html',
    standalone: true,
    imports: [
        CommonModule,
        FormsModule
    ],  styleUrls: ['./tip-list-common-config.component.scss']
})
export class TipListCommonConfigComponent implements OnInit {
  @Input() listHelper: TipDxListHelper;
  lang = input<any>();
  @Input() container: string;
  @Input() listType: "grid" | "tree" | "pivot";

  typeSpecificLangKeys:any = {};
  constructor() { }

  ngOnInit(): void {
    if(this.listType !== "tree") {
      this.typeSpecificLangKeys = {
        SAVE_CONFIG_AS: "SAVE_GRID_CONFIG_AS"
      }
    } else { 
      this.typeSpecificLangKeys = {
        SAVE_CONFIG_AS: "SAVE_TREE_LIST_CONFIG_AS"
      }
    }
  }

  closeModal ( modal:string ) {
    hideModal( '#' + modal );
  }

  isConfigNameEmpty() {
    if(lodash.isEmpty(this.listHelper.selectedLayoutConfig.configName) || this.listHelper.selectedLayoutConfig.configName === "") {
      this.listHelper.selectedLayoutConfig.canEdit = false;
    } else {
      this.listHelper.selectedLayoutConfig.canEdit = true;
    }
  }

  onConfigNameBlur() {
    if(this.listHelper.selectedLayoutConfig.configName) {
      this.listHelper.selectedLayoutConfig.configName = this.listHelper.selectedLayoutConfig.configName.trim();
    }
  }

  isOkButtonDisabled(): boolean {
    return !this.listHelper.selectedLayoutConfig.canEdit
           || !this.listHelper.selectedLayoutConfig.configName
           || this.listHelper.selectedLayoutConfig.configName.trim() === '';
  }

  isConfigNameInvalid(): boolean {
    return !this.listHelper.selectedLayoutConfig.configName
           || this.listHelper.selectedLayoutConfig.configName.trim() === '';
  }

}
