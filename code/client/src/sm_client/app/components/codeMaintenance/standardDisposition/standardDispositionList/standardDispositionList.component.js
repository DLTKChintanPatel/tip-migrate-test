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
