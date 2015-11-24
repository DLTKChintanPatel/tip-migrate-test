'use strict';
import '/styles/devExTheme.css!';

import template from './ipshowheader.html!text';
import controller from './ipshowheader.controller';
import './ipshowheader.css!';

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
