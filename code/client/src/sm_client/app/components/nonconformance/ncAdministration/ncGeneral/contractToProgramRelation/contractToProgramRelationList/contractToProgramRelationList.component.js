// LINT_TAG 614BE39B8D29CA47C377A9948D61242ADB534B825B0D5C15B950F4FB92723B77
'use strict';

import template from './contractToProgramRelationList.html-modified.js';
import controller from './contractToProgramRelationList.controller';

let contractToProgramRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToProgramRelationListComponent;