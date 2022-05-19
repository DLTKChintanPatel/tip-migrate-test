// LINT_TAG 96CEC5F4FCE06E6612A7CD573A5E2DA8255DBC3A67A57AA541F128D010B189D1
'use strict';

import template from './contractToProgramRelationQuery.html-modified.js';
import controller from './contractToProgramRelationQuery.controller';

let contractToProgramRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default contractToProgramRelationQueryComponent;