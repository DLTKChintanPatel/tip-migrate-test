'use strict';

import template from './updateLocation.html!text';
import controller from './updateLocation.controller';
import './updateLocation.css!';

let updateLocationComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default updateLocationComponent;
