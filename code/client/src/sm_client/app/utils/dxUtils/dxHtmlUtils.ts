import { DxHtmlEditorComponent } from "devextreme-angular";
import { Properties } from "devextreme/ui/html_editor";
import $log from 'hlog';
import lodash from 'lodash';


export function getDefaultHtmlEditorConfig() {
    let editorConfig: Properties = {
        "height":        500,
        "valueType":     'html',
        "mediaResizing": {
            "allowedTargets": [ 'images' ],
            "enabled":        true
        },
        "toolbar": {
            "multiline": false,
            "items":     [
                "undo",
                "redo",
                "separator",
                {
                    "name":           "size",
                    "acceptedValues": [ "8pt", "10pt", "12pt", "14pt", "18pt", "24pt", "36pt" ] },
                // {
                //      "name":           "font",
                //      // "acceptedValues": [ "Arial", "Courier New", "Georgia", "Impact", "Lucida Console", "Tahoma", "Times New Roman", "Verdana" ]
                //      "acceptedValues": ["Unifont", "Arial", "Calibri", "Simsun", "Malgun Gothic", "MingLiU" ]
                // }, 
                "separator",
                "bold",
                "italic",
                "strike",
                "underline",
                "separator",
                "alignLeft",
                "alignCenter",
                "alignRight",
                "alignJustify",
                "separator",
                {
                    "name":           "header",
                    "acceptedValues": [ 1, 2, 3, 4, 5, false ]
                },
                "separator",
                "orderedList",
                "bulletList",
                "separator",
                "color",
                "background",
                "separator",
                "link",
                "image",
                "separator",
                "clear",
                "codeBlock",
                "blockquote"
            ]
        }
    };
    return editorConfig;
}

export function setHtmlConfigToComponent(component: DxHtmlEditorComponent, editorConfig: Properties) {
    for(let key in editorConfig) {
        if(key !== 'onInitialized') {
            component.instance.option(key, editorConfig[key]);
        }
    }
    // component.instance.format("toolbar.font", "'Liberation Sans', Arial");
    component.instance.format("toolbar.font", "Unifont");
    component.instance.repaint();
}

export function removeHeadAndBodyTagsFromHTML ( memoText: string ): string {
    let htmlText = memoText;
    $log.info( 'Original text :' + htmlText );
    let wrapped = $( "<div>" + htmlText + "</div>" );
    wrapped.find( "meta" ).remove();
    wrapped.find( "title" ).remove();
    memoText = wrapped.html();
    $log.info( 'Modified text with Head and Body removed :' + memoText );
    return memoText;
}

/*
function argument: quillInstance
This function converts font of pasted html to Unifont.
Basically, it overrides the font attribute of pasted html.
*/
export function removeFontOnPasteFromHtml(quillInstane: any){
    quillInstane.clipboard.addMatcher(Node.ELEMENT_NODE, (node, delta) => { 
        delta.ops = delta.ops.map(op => {
            let updated_op = lodash.cloneDeep(op);
            if (updated_op.attributes !== undefined && updated_op.attributes !== null) {
                updated_op.attributes.font = 'Unifont';
            }
            return updated_op;
        })
        return delta;
    })
}
