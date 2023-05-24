import { AfterViewInit, Component, EventEmitter, Input, OnInit, Output } from "@angular/core";
import lodash from 'lodash';
import { TipSharedService } from "src/sm_client/app/sharedTools/tipSharedService.service";
import BaseComponentController from "../../../baseComponent.controller";
import { AngularDataService } from "src/sm_client/app/common/dataservice/angularDataService.service";

@Component({
    selector: "spec-inst-test-component",
    templateUrl: "./specInstTestComponent.html"
})
export class SpecInstTestComponent extends BaseComponentController implements OnInit, AfterViewInit {
    @Input() input: any;
    @Input() screenName: any;
    @Output() okClicked = new EventEmitter<any>();

    angularDataService: AngularDataService;

    valueObject : {
        textVal: string,
        numberVal: number
    }

    textVal: string;
    numberVal: number;

    constructor(public tipSharedService: TipSharedService) {
        super("specInstTest", tipSharedService.angularDataService, tipSharedService.uiRouter, null, tipSharedService);
        this.angularDataService = this.tipSharedService.angularDataService;
    }

    ngOnInit() {
        if(!lodash.isEmpty() && (typeof this.input) == "string") {
            this.input = JSON.parse(this.input);
        }
    }

    ngAfterViewInit(): void {
        if(!lodash.isEmpty(this.input)) {
            console.log("test " + this.input);
        }
        if(!lodash.isEmpty() && (typeof this.input) == "string") {
            this.input = JSON.parse(this.input);
        }
    }

    ngOnChanges() {
        if(!lodash.isEmpty(this.input) && (typeof this.input) == "string") {
            this.input = JSON.parse(this.input);
            this.input.okClicked = eval(this.input.okClicked);
        }
        if(this.screenName == "specificInstructions") {
            console.log("spec inst");
        }
    }

    testButtonClicked() {
        this.valueObject = {
            textVal : this.textVal,
            numberVal: this.numberVal
        }
        // this.okClicked.emit(this.valueObject);
        if(this.input.okClicked) {
            this.input.okClicked(this.valueObject);
        }
    }
}