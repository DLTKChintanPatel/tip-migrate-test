// LINT_TAG 931A2BD86D3898304C32D0054109296C4BF74DB3E016162167D14455222469EF
'use strict';
import template from './partGroupQuery.html!text';
import controller from './partGroupQuery.controller';

let partGroupQueryComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default partGroupQueryComponent;
