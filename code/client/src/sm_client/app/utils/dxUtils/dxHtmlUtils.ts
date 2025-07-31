import { DxHtmlEditorComponent } from "devextreme-angular";
import { Properties } from "devextreme/ui/html_editor";
import $log from 'hlog';
import lodash from 'lodash';
import { RichTextEditorService } from '../editor/rich-text-editor.service';
import { EditorUsagePattern } from '../editor/rich-text-editor.types';

/**
 * HTML Editor Utilities
 * 
 * PERFORMANCE NOTE: For better performance, consider using RichTextEditorService directly:
 * 
 * // In component constructor:
 * constructor(private richTextEditorService: RichTextEditorService) {}
 * 
 * // In component initialization:
 * ngAfterViewInit() {
 *   this.richTextEditorService.configureEditor(this.editor, {
 *     usagePattern: EditorUsagePattern.FULL_EDITING,
 *     onContentChanged: (content) => this.handleContentChange(content)
 *   });
 * }
 */


export function getDefaultHtmlEditorConfig() {
    let editorConfig: Properties = {
        "height":        500,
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
export function removeFontOnPasteFromHtml(quillInstance: any){
    quillInstance.clipboard.addMatcher(Node.ELEMENT_NODE, (node, delta) => { 
        delta.ops = delta.ops.map(op => {
            let updated_op = lodash.cloneDeep(op);
            if (updated_op.attributes !== undefined && updated_op.attributes !== null) {
                updated_op.attributes.font = 'Open Sans';
            }
            return updated_op;
        })
        return delta;
    })
}

/**
 * Helper function to configure editor using the optimized RichTextEditorService
 * 
 * @param editor The DxHtmlEditor component to configure
 * @param editorService The RichTextEditorService instance
 * @param config The DevExtreme editor configuration
 * @returns True if configuration was successful, false otherwise
 */
export function configureEditorWithService(
  editor: DxHtmlEditorComponent, 
  editorService: RichTextEditorService,
  config: Properties
): boolean {
  if (!editor || !editorService) return false;
  
  // Map from DevExtreme config to RichTextEditorOptions
  const options: any = {
    usagePattern: EditorUsagePattern.CUSTOM,
    height: config.height as number,
    // Handle width conversion from function to string|number
    width: typeof config.width === 'function' ? 
      (config.width as Function)() : 
      config.width as string | number,
    readOnly: config.readOnly as boolean,
    toolbar: config.toolbar,
    onContentReady: config.onContentReady as ((e: any) => void)
  };
  
  // Use the optimized service
  return editorService.configureEditor(editor, options);
}


export function getDefaultTinyMCEEditorConfig(self: any, isReadOnly: boolean) {
    let editorConfig = {
        license_key: 'gpl',
        branding: false,
        elementpath: false,
        base_url: 'assets/tinymce', // Root for resources
        suffix: '.min',
        readonly: false,
        browser_spellcheck: false,
        content_css: [
            'assets/global/css/tinymceCustom.css',
            'assets/global/css/bootstrap.css',
            'assets/global/css/devExTheme.css'
        ],
        menubar: false,
        plugins: [
            'advlist', 'autolink', 'link', 'image', 'lists', 
            'searchreplace', 'fullscreen', 'media', 'table'
          ],
        toolbar: 'styles | bold italic underline strikethrough subscript superscript | fontsize | forecolor backcolor | alignleft aligncenter alignright alignjustify | ' +
            'bullist numlist outdent indent | link image media fullscreen',
        font_size_formats: "8px 9px 10px 11px 12px 14px 18px 24px 36px",
        paste_data_images: true, // if you want to support inline images
        paste_enable_default_filters: false,
        paste_webkit_styles: 'all',
        paste_merge_formats: true,
        paste_retain_style_properties: 'all',
        image_title: true,
        automatic_uploads: true,
        file_picker_types: 'image',
        file_picker_callback: (cb, value, meta) => {
            const input = document.createElement('input');
            input.setAttribute('type', 'file');
            input.setAttribute('accept', 'image/*');
            input.onchange = () => {
                const file = input.files[0];
                if (file) {
                    const reader = new FileReader();
                    reader.onload = () => {
                        cb(reader.result as string, { title: file.name });
                    };
                    reader.onerror = () => { 
                        $log.error('Image uploading or loading failed');
                    };
                    reader.readAsDataURL(file);
                }
            };
            input.click();
        },
        images_upload_handler: (blobInfo, progress) => new Promise((resolve, reject) => {
            try {
                // blobInfo.blob() gives the blob
                // blobInfo.base64() gives the base64 string data
                const base64str = `data:${blobInfo.blob().type};base64,${blobInfo.base64()}`;
                resolve(base64str); // Resolve the promise with the base64 data URI
            } catch (e) {
                reject({ message: "Image to base64 conversion failed: " + e.message, remove: true });
            }
        }),
        setup: (editor) => {
            editor.on('input', (event) => {
                if (self.tinymceFirstLoad) {
                   self.tinymceFirstLoad = false;
                } else {
                    self.updateSpecificInstructionText();
                }
            });

            editor.on('click', (event) => {
                if (event.target.type === 'checkbox') {
                    setTimeout(() => {
                        const checkboxElement = event.target;

                        checkboxElement.checked = !checkboxElement.checked;
                        checkboxElement.dispatchEvent(new Event('change'));
                    }, 300);
                    self.updateSpecificInstructionText();
                }
            });
        },
        init_instance_callback: (editor) => {
            self.tinyMceLoaded = true;
            
            self.tinyMceEditor.editor.off('blur');
        },
        content_style: `
            body {
                padding: 10px;
                font-family: "Open Sans", sans-serif;
                overflow-x: auto;
            }
            table, th, td {
                border: 1px solid black;
                border-collapse: collapse;
            }
            th, td {
                padding: 5px;
            }
            `
    };
    if (isReadOnly) {
        editorConfig.readonly = true;
    }
    return editorConfig;
}
