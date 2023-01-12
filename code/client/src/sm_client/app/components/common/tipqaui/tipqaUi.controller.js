// LINT_TAG DC5C058B3730058839ED9932C982C2CA01D50403217150BB2E0CDEAEFF67592A
'use strict';
import $log from 'hlog';
const MYSCOPE = new WeakMap();
var currentElement = "";
import { showHelpForm } from './../modalHelpDoc/helpForm.controller';
class TipQaUiController {
    constructor ( $stateParams, $state, $q, $scope ) {
        this.name = 'tipqaUi';
        MYSCOPE.set(this, $scope);
    }

    checkBoxToggled (e) {
        $log.info(e);
        if (e.value == undefined || !e.event) {
            /**
             * Return - in this case, else we get into a loop
             *  and go out of stack.
             */
            return;
        }
        if (e.previousValue) {
            /** Handles the case when the previous value is true */
            $("#" + e.element.context.id).dxCheckBox({
                "value": false
            });
        } else {
            if (e.previousValue === false) {
                /** Handles the case when the previous value is defined and is false */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": undefined
                });
            } else {
                /** Handles the case when the previous value is undefined */
                $("#" + e.element.context.id).dxCheckBox({
                    "value": true
                });
            }
        }
        let element = this.$parent.vm.element;
        if (element.ngChangeEvent) {
            element.ngChangeEvent(element.bindValue, element.id);
        }
    }

    //Create listeners for the modal help and calls the help. Only one will run at a time (the last thing the user gets into focus).
    helpModalListener(name, helpPage, element) {
        let scope = MYSCOPE.get(this);      //The current scope.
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
        if (dateObj) {
            let date = new Date(dateObj);
            let str = "" + (date.getMonth() + 1);
            let pad = "00";
            let month = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getDate();
            let day = pad.substring(0, pad.length - str.length) + str;
            pad = "0000";
            str = "" + date.getFullYear();
            let year = pad.substring(0, pad.length - str.length) + str;
            pad = "00";
            let initHours = date.getHours();
            let adjustedHours = initHours == 0 ? 12 : (initHours > 12 ? initHours - 12 : initHours);
            str = "" + adjustedHours;
            let hours = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getMinutes();
            let minutes = pad.substring(0, pad.length - str.length) + str;
            str = "" + date.getSeconds();
            let seconds = pad.substring(0, pad.length - str.length) + str;
            let amOrPm = initHours >= 12 ? ' pm' : ' am';

            let frmtDate = (month + '/' + day + '/' + year + " " + hours + ":" + minutes + ":" + seconds + amOrPm);
            if (frmtDate.includes("NaN")) {
                return null;
            } else {
                return frmtDate;
            }
        } else {
            return null;
        }
    }

    keydownEvent(event, element) {
        if (event.keyCode == 13 && element.ngEnterEvent) {
            element.ngEnterEvent(element.id);
        }
        if (event.keyCode == 9 && element.ngTabEvent) {
            event.preventDefault();
            element.ngTabEvent(element.id);
        }
    }
}

export default TipQaUiController;