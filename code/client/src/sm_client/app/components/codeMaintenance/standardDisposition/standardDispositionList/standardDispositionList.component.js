// LINT_TAG 32ECFFB087F8435A33ECCA1F600FBD135E8B2B41528D44A20CA4FBED94318FC7
'use strict';
import template from './standardDispositionList.html!text';
import controller from './standardDispositionList.controller';

let standardDispositionListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default standardDispositionListComponent;
