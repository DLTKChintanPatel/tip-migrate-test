// LINT_TAG 12DBBAA62474E884FE12EFC3A28158C51D86C5CCC77B8B3CB7B107B310AC685
'use strict';
import template from './sampleMethodList.html!text';
import controller from './sampleMethodList.controller';

let sampleMethodListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default sampleMethodListComponent;
