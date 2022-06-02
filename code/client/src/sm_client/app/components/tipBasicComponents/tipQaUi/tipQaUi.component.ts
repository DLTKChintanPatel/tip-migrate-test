import { Component, EventEmitter, Inject, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import {dateToFrmtDateDetailed} from '../../../utils/dateUtils'
import { showHelpForm } from '../../common/modalHelpDoc/helpForm.controller';
import { TipQaUiElement } from './tipQaUi.types';



var currentElement = "";      //Used in helpModalListener() to hold the current listener. Used to check with a local var, so only one will listen runs at once.

@Component({
  selector: 'tip-qa-ui',
  templateUrl: './tipQaUi.html'
})

export class TipQaUiComponent implements OnChanges {
    @Input() element: TipQaUiElement;
    @Output() elementChange = new EventEmitter();
    @Input() lang: any;
    @Input() pageScope: any;
    name: string;
    rootScope: any;
    
    constructor(@Inject('$rootScope') rootScope: any) {
        this.name = 'tipQaUi';
        this.rootScope = rootScope;
    }

    ngOnChanges(changes: SimpleChanges): void {
        this.elementChange.emit(this.element);
    }

    // checkBoxToggled (e) {
    //     log.info(e);
    //     if (e.value == undefined || !e.event) {
    //         /**
    //          * Return - in this case, else we get into a loop
    //          *  and go out of stack.
    //          */
    //         return;
    //     }
    //     if (e.previousValue) {
    //         /** Handles the case when the previous value is true */
    //         $("#" + e.element.context.id).dxCheckBox({
    //             "value": false
    //         });
    //     } else {
    //         if (e.previousValue === false) {
    //             /** Handles the case when the previous value is defined and is false */
    //             $("#" + e.element.context.id).dxCheckBox({
    //                 "value": undefined
    //             });
    //         } else {
    //             /** Handles the case when the previous value is undefined */
    //             $("#" + e.element.context.id).dxCheckBox({
    //                 "value": true
    //             });
    //         }
    //     }
    //     let element = this.$parent.vm.element;
    //     if (element.ngChangeEvent) {
    //         element.ngChangeEvent(element.bindValue, element.id);
    //     }
    // }

    //Create listeners for the modal help and calls the help. Only one will run at a time (the last thing the user gets into focus).
    helpModalListener(name, helpPage, element) {
        let scope = this.rootScope;    //The current scope.
        var map = { "18": false, "112": false };    //The keys Alt (18) and F1 (112).

        function helpEventListener(e) {
            if (currentElement == element) {      //If false then the user clicked on more then one thing.
                if (e.keyCode in map) {
                    map[e.keyCode] = true;

                    if (map[18] && map[112]) {
                        map[18] = false;
                        map[112] = false;

                        var id = "";        //Holds the id of the html tag to regain focus after the modal closes, if one is present.

                        try {
                            if (e.target.id != null && e.target.id.trim() != "") {      //If an id exists. If not then no focus will be set.
                                if (e.target.id != "helpmodal") {       //This makes sure the modal id does not try to gain focus.
                                    id = e.target.id;
                                }
                            }
                        } catch (ex) {
                            //
                        }

                        showHelpForm(this, name, helpPage, scope, id);
                        scope.$apply();
                    }
                }
            } else {
                document.removeEventListener("keydown", helpEventListener);
            }
        }

        function helpEventListenerKeyup(e) {    //Resets the keys to false when they are not currently pussed down.
            map[18] = false;
            map[112] = false;
        }

        if (currentElement != element) {      //Used to check for multiple of the same listeners are trying to run. Like holding down keys to repeatedly run more of them.
            currentElement = element;         //The checker for only the last thing in focus and only one modal.

            document.addEventListener("keydown", helpEventListener);
            document.addEventListener("keyup", helpEventListenerKeyup);
        }

        if (scope) {
            scope.$on('$destroy', () => {       //Destroy any listeners when a new page is loaded.
                document.removeEventListener("keydown", helpEventListener);
                document.removeEventListener("keyup", helpEventListenerKeyup);
                map = null;
                currentElement = "";      //If this is not here when the user gets focus of something, leaves the page, and comes back, they will not be able to
            });                                                     //create a listiner right off the bat without gaining focus of something else before it.
        }
    }

    dateToFrmtDateDetailedCorrectHours(dateObj) {
        dateToFrmtDateDetailed(dateObj);
    }
    
}
