// LINT_TAG A98D88AA12051FC13AECE3DA233ABBA43406FADFA79C9B3954BF31DAFAB6AF5F
'use strict';
import template from './dmHeaderPageList.html!text';
import controller from './dmHeaderPageList.controller';

let dmHeaderPageListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default dmHeaderPageListComponent;
