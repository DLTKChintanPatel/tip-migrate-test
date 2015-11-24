'use strict';
import '/styles/devExTheme.css!';
import template from './ncshowheader.html!text';
import controller from './ncshowheader.controller';
import './ncshowheader.css!';

let ncshowheaderComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default ncshowheaderComponent;
