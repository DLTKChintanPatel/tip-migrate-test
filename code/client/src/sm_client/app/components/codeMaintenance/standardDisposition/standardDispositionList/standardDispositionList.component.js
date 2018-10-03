// LINT_TAG D528BE80D7161FB82BA60FD7796D626E89E6610F018F356A51763C2363D9E66E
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
