'use strict';
import template from './mdRoutingList.html!text';
import controller from './mdRoutingList.controller';

let mdRoutingListComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default mdRoutingListComponent;