// LINT_TAG F4389DFF32F89035915253847302B68C798FEDCA8561E041E94D5B1BB1727C86
'use strict';

import template from './processToDefectRelationQuery.html-modified.js';
import controller from './processToDefectRelationQuery.controller';

let processToDefectRelationQueryComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default processToDefectRelationQueryComponent;