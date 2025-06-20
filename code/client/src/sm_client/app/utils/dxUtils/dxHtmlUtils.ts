import { DxHtmlEditorComponent } from "devextreme-angular";
import { Properties } from "devextreme/ui/html_editor";
import $log from 'hlog';
import lodash from 'lodash';


export function getDefaultHtmlEditorConfig() {
    let editorConfig: Properties = {
        "height": 500,
        "valueType": 'html',
        "mediaResizing": {
            "allowedTargets": [ 'images' ],
            "enabled": true
        },
        
        // Toolbar configuration
        "toolbar": {
            "multiline": false,
            "items": [
                "undo",
                "redo",
                "separator",
                {
                    "name": "size",
                    "acceptedValues": [ "8pt", "10pt", "12pt", "14pt", "18pt", "24pt", "36pt" ] 
                },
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
                    "name": "header",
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
    // Apply options using the original method
    for(let key in editorConfig) {
        if(key !== 'onInitialized') {
            component.instance.option(key, editorConfig[key]);
        }
    }
    
    // Apply Quill-specific optimizations when the editor is ready
    component.instance.on('contentReady', () => {
        if (component.instance) {
            const quillInstance = component.instance.getQuillInstance();
            if (quillInstance) {
                // Optimize Quill's update cycle for faster typing
                if (quillInstance.options && quillInstance.options.modules && quillInstance.options.modules.keyboard) {
                    quillInstance.options.modules.keyboard.delay = 0;
                }
                
                // Reduce history overhead during typing
                if (quillInstance.history) {
                    quillInstance.history.delay = 1000;
                    quillInstance.history.maxStack = 50;
                }
            }
        }
    });
    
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
This function converts font of pasted html to Open Sans.
Basically, it overrides the font attribute of pasted html.
*/
export function removeFontOnPasteFromHtml(quillInstane: any){
    // Instead of using a costly deep clone on every operation,
    // make a more efficient copy only of the attributes object
    quillInstane.clipboard.addMatcher(Node.ELEMENT_NODE, (node, delta) => { 
        delta.ops = delta.ops.map(op => {
            // Don't deep clone the entire operation, which is expensive
            if (op.attributes) {
                // Create a shallow copy of the attributes only
                op.attributes = { ...op.attributes, font: 'Open Sans' };
            }
            return op;
        });
        return delta;
    });
}
