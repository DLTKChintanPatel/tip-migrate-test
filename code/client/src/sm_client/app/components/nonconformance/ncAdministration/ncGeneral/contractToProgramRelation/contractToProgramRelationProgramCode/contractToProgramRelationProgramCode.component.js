// LINT_TAG 78ADF83AF66DBE368BC877D692414FA870632CEF1291C6B29D906A699FD02A60
'use strict';

import template from './contractToProgramRelationProgramCode.html!text';
import controller from './contractToProgramRelationProgramCode.controller';

let contractToProgramRelationProgramCodeComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToProgramRelationProgramCodeComponent;