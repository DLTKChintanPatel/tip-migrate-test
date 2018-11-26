// LINT_TAG A7D6D54F19FBF49FDCE86683532D5F9953D76DD136E5A3814A9BCE05C458FE68
'use strict';
import template from './stockRoomLocationFormView.html!text';
import controller from './stockRoomLocationFormView.controller';

let stockRoomLocationFormViewComponent = function(){
	return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
		scope: {},
		bindToController: true
	};
};

export default stockRoomLocationFormViewComponent;
