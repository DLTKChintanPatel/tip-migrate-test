// LINT_TAG C99BF148AE2312A066C908AA08EF9EA809653E53D917D3C2DD886A50C9D9FBF8
'use strict';

import template from './factoryToDispositionRelationList.html!text';
import controller from './factoryToDispositionRelationList.controller';

let factoryToDispositionRelationListComponent = function(){
    return {
		template,
		controller,
		restrict: 'E',
		controllerAs: 'vm',
        scope: {},
        bindToController: true
	};
}

export default factoryToDispositionRelationListComponent;