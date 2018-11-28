// LINT_TAG 83E8AB3BF149BAB46673F59EF27225412A280732B373FED8D7E48778A0C4C5A2
'use strict';

import template from './dmVoidDocumentList.html!text';
import controller from './dmVoidDocumentList.controller';

let dmVoidDocumentListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default dmVoidDocumentListComponent;