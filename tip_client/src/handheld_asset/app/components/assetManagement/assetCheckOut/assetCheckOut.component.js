'use strict';

import template from './assetCheckOut.html!text';
import controller from './assetCheckOut.controller';
import './assetCheckOut.css!';

let assetCheckOutComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default assetCheckOutComponent;
