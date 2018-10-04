// LINT_TAG 79EFF30AB3FB591D144ED1081AE5B60245046C39280DAB9612B3F91E9607D861
'use strict';
import template from './taskCodeList.html!text';
import controller from './taskCodeList.controller';

let taskCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default taskCodeListComponent;
