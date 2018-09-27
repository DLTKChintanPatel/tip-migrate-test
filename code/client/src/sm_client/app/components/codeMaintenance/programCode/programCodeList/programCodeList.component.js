// LINT_TAG 75DE3B9DA25E256C903C191B0528164AB2F71820DFF27CCDCCA0C35BF2A03AFE
'use strict';
import template from './programCodeList.html!text';
import controller from './programCodeList.controller';

let programCodeListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default programCodeListComponent;
