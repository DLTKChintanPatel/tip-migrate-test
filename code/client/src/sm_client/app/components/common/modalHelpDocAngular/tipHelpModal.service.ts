import { BsModalService } from 'ngx-bootstrap/modal';
import { Injectable } from '@angular/core';
import { isNullOrEmpty } from 'src/sm_client/app/utils/objectUtils';
import DataService from '../../../common/dataservice/dataService';
import { AngularDataService } from 'src/sm_client/app/common/dataservice/angularDataService.service';
import {BehaviorSubject} from 'rxjs';

@Injectable({
    providedIn: 'root'
  })
export class TipHelpModalService {
    private _navItemSource : BehaviorSubject<'open' | 'close'> = 
    new BehaviorSubject('close');
    dataService: DataService;
    angularDataService: AngularDataService;
    name: string;
    fileHelpPage: any;
    navItem$ = this._navItemSource.asObservable();
    currentElement: any;
    map: any;
    id: any;

    constructor(dataService: DataService, angularDataService: AngularDataService, private bsModalService: BsModalService) {
		this.dataService = dataService;
        this.angularDataService = angularDataService;
        this.initialize();
	}

    initialize() {
        this.map = new Map<any, any>();
        this.name = "";
        this.fileHelpPage = "";
    }
    
    open() {
        this._navItemSource.next('open');
    }

    close() {
        this._navItemSource.next('close');
        this.currentElement = '';
    }

    //Create listeners for the modal help and calls the help. Only one will run at a time (the last thing the user gets into focus).
    angularHelpModalListener(name, helpPage, element?) {
        this.map = new Map<any, any>();
        this.map.set(18, false);        //The keys Alt (18) and F1 (112).
        this.map.set(112, false);
        this.name = name;
        this.fileHelpPage = helpPage;

        let helpEventListener = (e) => {
            if (this.currentElement == element) {      //If false then the user clicked on more then one thing.
                console.log(e);
                if (this.map.has(e.keyCode)) {
                    this.map[e.keyCode] = true;

                    if (this.map[18] && this.map[112]) {
                        this.map[18] = false;
                        this.map[112] = false;

                        this.id = "";        //Holds the id of the html tag to regain focus after the modal closes, if one is present.

                        try {
                            if (e.target.id != null && e.target.id.trim() != "") {      //If an id exists. If not then no focus will be set.
                                if (e.target.id != "helpmodal") {       //This makes sure the modal id does not try to gain focus.
                                    this.id = e.target.id;
                                }
                            }
                        } catch (ex) {
                            //
                        }
                        this.open();
                    }
                }
            } 
            else {
                document.removeEventListener("keydown", helpEventListener);
            }
        }

        let helpEventListenerKeyup = (e) => {    //Resets the keys to false when they are not currently pussed down.
            this.map[18] = false;
            this.map[112] = false;
        }

        if (this.currentElement != element) {      //Used to check for multiple of the same listeners are trying to run. Like holding down keys to repeatedly run more of them.
            this.currentElement = element;         //The checker for only the last thing in focus and only one modal.

            document.addEventListener("keydown", helpEventListener);
            document.addEventListener("keyup", helpEventListenerKeyup);
        }
    }
}
