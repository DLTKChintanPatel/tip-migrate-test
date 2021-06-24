// LINT_TAG 1F28CF2E2705AF7ABFF3971DE0DA8F21C3337CF2ABFD0F028680AE434C13AF87
'use strict';
import $log from 'hlog';
import lodash from 'lodash';
import moment from 'moment';
import Enums from '../enums';

class TipDateFieldController {
    constructor($scope, dataService, $timeout, messageDialogBoxService) {
        this.scope = $scope;
        this.dataService = dataService;
        this.userData = this.dataService.getUser().getUserData();
        this.vari = this.dataService.returnLanguage();
        this.$timeout = $timeout;
        this.messageDialogBoxService = messageDialogBoxService;
        this.enums = new Enums();
        this.showingWarning = false;
        this.$onInit = () => {
            this.initialize();
        };
    }

    initialize() {
        this.setDefaultRequiredValues();
        this.dateBoxConfiguration = getDefaultDateBoxConfiguration(this.type);
        this.setMinMaxForDateBoxConfiguration(this.dateBoxConfiguration);
        this.setEventsInConfiguration(this.dateBoxConfiguration);
        this.setReadOnlyAttribute(this.dateBoxConfiguration);
        this.setCss(this.dateBoxConfiguration);
        this.setInputId(this.dateBoxConfiguration);
        lodash.merge(this.dateBoxConfiguration, this.configuration);
    }

    setReadOnlyAttribute(configuration) {
        if (this.readonly) {
            lodash.set(configuration, 'bindingOptions.readOnly', 'vm.readonly');
        }
    }

    getOutOfRangeMessageOfComponent(component) {
        return component.option('dateOutOfRangeMessage');
    }

    showWarning(message, focusElement) {
        if (!this.showingWarning) {
            this.showingWarning = true;
            this.messageDialogBoxService.show(message, this.enums.MESSAGE_DIALOG_BOX.OK).then(() => {
                focusElement.focus();
                this.showingWarning = false;
            });
        }
    }

    setMinMaxForDateBoxConfiguration(configuration) {
        if (!this.dateOutOfRangeMessage) {
            this.dateOutOfRangeMessage = getDefaultDateOutOfRangeMessage(this.min, this.max, this.vari[0], getDefaultDateFormatForMessage(this.type));
        }

        const validate = (e, callback) => {
            this.$timeout(() => {
                if (!e.component.option('isValid')) {
                    const message = this.getOutOfRangeMessageOfComponent(e.component);
                    if (this.showMessageInModal && message) {
                        this.showWarning(message, e.component);
                    } else {
                        e.component.focus();
                    }
                } else if (callback) {
                    callback(e);
                }
            }, 10);
        };

        if (this.min) {
            lodash.set(configuration, 'bindingOptions.min', 'vm.min');
        }

        if (this.max) {
            lodash.set(configuration, 'bindingOptions.max', 'vm.max');
        }

        if (this.dateOutOfRangeMessage) {
            lodash.set(configuration, 'bindingOptions.dateOutOfRangeMessage', 'vm.dateOutOfRangeMessage');
        }

        configuration.onValueChanged = (e) => validate(e, this.onValueChanged);

        configuration.onFocusOut = (e) => validate(e, this.onFocusOut);
    }

    setEventsInConfiguration(configuration) {
        configuration.onFocusIn = (e) => {
            this.onFocusIn && this.onFocusIn(e);
        };
    }

    setDefaultRequiredValues() {
        if (!this.type) {
            this.type = 'date';
        }
    }

    setCss(configuration) {
        if (this.className) {
            lodash.set(configuration, 'elementAttr.class', this.className);
        }
    }

    setInputId(configuration) {
        if (this.inputId) {
            lodash.set(configuration, 'inputAttr.id', this.inputId);
        }
    }
}

export function getDefaultDateBoxConfiguration(type) {
    return {
        type,
        "showClearButton": true,
        "useMaskBehavior": true,
        "displayFormat":   getDefaultDisplayFormat(type),
        "placeholder":     getDefaultPlaceHolder(type)
    };
}

export function getDefaultDisplayFormat(type) {
    switch (type) {
        case 'date':
            return "MM/dd/yyyy";
        case 'datetime':
            return "MM/dd/yyyy hh:mm a";
        default:
            return undefined;
    }
}

export function getDefaultPlaceHolder(type) {
    switch (type) {
        case 'date':
            return "mm/dd/yyyy";
        case 'datetime':
            return "mm/dd/yyyy hh:mm";
        default:
            return undefined;
    }
}

export function getDefaultDateFormatForMessage(type) {
    switch (type) {
        case 'date':
            return "MM/DD/YYYY";
        case 'datetime':
            return "MM/DD/YYYY hh:mm a";
        default:
            return "";
    }
}

export function getDefaultDateOutOfRangeMessage(min, max, lang, displayFormat) {
    if (min && !max) {
        return lang.DATE_CANNOT_BE_BEFORE.replace("%1%", moment(min).format(displayFormat));
    }
    if (!min && max) {
        return lang.DATE_CANNOT_BE_AFTER.replace("%1%", moment(max).format(displayFormat));
    }
    if (min && max) {
        return lang.DATE_NEEDS_TO_BE_WITHIN.replace("%1%", moment(min).format(displayFormat))
            .replace("%2%", moment(max).format(displayFormat));
    }
    return "";
}

export default TipDateFieldController;
