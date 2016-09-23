'use strict';

import template from './ipshowheader.html!text';
import controller from './ipshowheader.controller';

let ipshowheaderComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ipshowheaderComponent;
