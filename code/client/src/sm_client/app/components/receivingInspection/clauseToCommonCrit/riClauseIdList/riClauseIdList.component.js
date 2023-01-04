// LINT_TAG 9BE47D3B717BC47F333EFEA3AECD47B6329D31B49845D44D42AFE808796B2910
'use strict';

import template from './riClauseIdList.html-modified.js';
import controller from './riClauseIdList.controller';

let riClauseIdListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default riClauseIdListComponent;
