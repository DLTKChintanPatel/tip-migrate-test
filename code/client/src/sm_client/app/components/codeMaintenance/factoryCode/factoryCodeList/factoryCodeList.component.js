// LINT_TAG A1453606B22763235BC3B86DC60E7975866E272F8100B4496476CCA76BC9B92F
'use strict';
import template from './factoryCodeList.html!text';
import controller from './factoryCodeList.controller';

let factoryCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default factoryCodeListComponent;
