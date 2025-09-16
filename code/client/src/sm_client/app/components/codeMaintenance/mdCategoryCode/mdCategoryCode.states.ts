import { Ng2StateDeclaration } from "@uirouter/angular";
import { mdCategoryCodeState } from "./mdCategoryCode.state";
import { mdCategoryCodeListState } from "./mdCategoryCodeList/mdCategoryCodeList.state";
import { mdCategoryCodeFormViewState } from "./mdCategoryCodeFormView/mdCategoryCodeFormView.state";
import { mdCategoryCodeQueryState } from "./mdCategoryCodeQuery/mdCategoryCodeQuery.state";

export const mdCategoryCodeStates: Ng2StateDeclaration[] = [
  mdCategoryCodeState,
  mdCategoryCodeListState,
  mdCategoryCodeFormViewState,
  mdCategoryCodeQueryState
];