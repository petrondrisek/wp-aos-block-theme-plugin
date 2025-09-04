import { __ } from "@wordpress/i18n";
import { addFilter } from "@wordpress/hooks";
import { createHigherOrderComponent } from "@wordpress/compose";
import { Fragment } from "@wordpress/element";
import { 
    SelectControl, 
    PanelBody,
    __experimentalNumberControl as NumberControl 
} from '@wordpress/components';
import { InspectorControls } from '@wordpress/block-editor';

// Přidání atributu pro všechny bloky
const addAttributes = (settings) => {
  if (!settings.attributes) {
    settings.attributes = {};
  }

  const customAosAttributes = {
    AosAnimationType: {
      type: 'string',
      default: 'default',
    },
    AosAnimationDuration: {
      type: 'number',
      default: 1000,
    },
    AosAnimationDelay: {
      type: 'number',
      default: 0,
    },
    AosAnimationOffset: {
      type: 'number',
      default: 0,
    },
    AosAnimationEasing: {
      type: 'string',
      default: 'default',
    },
    AosAnimationAnchorPlacement: {
      type: 'string',
      default: 'default',
    }
  }

  settings.attributes = Object.assign({}, settings.attributes, customAosAttributes);
  
  return settings;
};

const withInspectorControls = createHigherOrderComponent((BlockEdit) => {
  return (props) => {
    const { attributes, setAttributes } = props;

    return (
      <Fragment>
        <BlockEdit {...props} />
        <InspectorControls>
          <PanelBody title="Scroll animation" initialOpen={false}>
            <SelectControl
                __next40pxDefaultSize
                __nextHasNoMarginBottom
                label={ __( 'Animation type', 'aos-inspector-control' ) }
                value={ attributes.AosAnimationType }
                onChange={ ( value ) => setAttributes( { AosAnimationType: value } ) }
                options={[
                    { value: "default", label: "None" },
                    { value: "fade", label: "Fade (in)" },
                    { value: "fade-up", label: "Fade up" },
                    { value: "fade-down", label: "Fade down" },
                    { value: "fade-left", label: "Fade left" },
                    { value: "fade-right", label: "Fade right" },
                    { value: "fade-up-right", label: "Fade up right" },
                    { value: "fade-up-left", label: "Fade up left" },
                    { value: "fade-down-right", label: "Fade down right" },
                    { value: "fade-down-left", label: "Fade down left" },

                    { value: "flip-up", label: "Flip up" },
                    { value: "flip-down", label: "Flip down" },
                    { value: "flip-left", label: "Flip left" },
                    { value: "flip-right", label: "Flip right" },

                    { value: "zoom-in", label: "Zoom in" },
                    { value: "zoom-in-up", label: "Zoom in up" },
                    { value: "zoom-in-down", label: "Zoom in down" },
                    { value: "zoom-in-left", label: "Zoom in left" },
                    { value: "zoom-in-right", label: "Zoom in right" },

                    { value: "zoom-out", label: "Zoom out" },
                    { value: "zoom-out-up", label: "Zoom out up" },
                    { value: "zoom-out-down", label: "Zoom out down" },
                    { value: "zoom-out-left", label: "Zoom out left" },
                    { value: "zoom-out-right", label: "Zoom out right" },

                    { value: "slide-up", label: "Slide up" },
                    { value: "slide-down", label: "Slide down" },
                    { value: "slide-left", label: "Slide left" },
                    { value: "slide-right", label: "Slide right" }
                ]}
            />
            <SelectControl
                __next40pxDefaultSize
                __nextHasNoMarginBottom
                label={ __( 'Animation easing', 'aos-inspector-control' ) }
                value={ attributes.AosAnimationEasing }
                onChange={ ( value ) => setAttributes( { AosAnimationEasing: value } ) }
                options={[
                    { value: "default", label: "Default" },
                    { value: "linear", label: "Linear" },
                    { value: "ease", label: "Ease" },
                    { value: "ease-in", label: "Ease in" },
                    { value: "ease-out", label: "Ease out" },
                    { value: "ease-in-out", label: "Ease in out" },
                    { value: "ease-in-sine", label: "Ease in sine" },
                    { value: "ease-out-sine", label: "Ease out sine" },
                    { value: "ease-in-out-sine", label: "Ease in out sine" },
                    { value: "ease-in-quad", label: "Ease in quad" },
                    { value: "ease-out-quad", label: "Ease out quad" },
                    { value: "ease-in-out-quad", label: "Ease in out quad" },
                    { value: "ease-in-cubic", label: "Ease in cubic" },
                    { value: "ease-out-cubic", label: "Ease out cubic" },
                    { value: "ease-in-out-cubic", label: "Ease in out cubic" },
                    { value: "ease-in-back", label: "Ease in back" },
                    { value: "ease-out-back", label: "Ease out back" },
                    { value: "ease-in-out-back", label: "Ease in out back" }
                ]}
            />

            <NumberControl
                __next40pxDefaultSize
                __nextHasNoMarginBottom
                label={ __( 'Animation duration', 'aos-inspector-control' ) }
                value={ attributes.AosAnimationDuration }
                onChange={ ( value ) => setAttributes( { AosAnimationDuration: value } ) }
                min={ 0 }
                max={ 10000 }
                step={ 100 }
            />

            <NumberControl
                __next40pxDefaultSize
                __nextHasNoMarginBottom
                label={ __( 'Animation offset', 'aos-inspector-control' ) }
                value={ attributes.AosAnimationOffset }
                onChange={ ( value ) => setAttributes( { AosAnimationOffset: value } ) }
                min={ 0 }
                max={ 10000 }
                step={ 100 }
            />

            <NumberControl
                __next40pxDefaultSize
                __nextHasNoMarginBottom
                label={ __( 'Animation delay', 'aos-inspector-control' ) }
                value={ attributes.AosAnimationDelay }
                onChange={ ( value ) => setAttributes( { AosAnimationDelay: value } ) }
                min={ 0 }
                max={ 10000 }
                step={ 100 }
            />

            <SelectControl
                __next40pxDefaultSize
                __nextHasNoMarginBottom
                label={ __( 'Animation anchor placement', 'aos-inspector-control' ) }
                value={ attributes.AosAnimationAnchorPlacement }
                onChange={ ( value ) => setAttributes( { AosAnimationAnchorPlacement: value } ) }
                options={[
                    { value: "default", label: "Default" },
                    { value: "top-top", label: "Top top" },
                    { value: "top-center", label: "Top center" },
                    { value: "top-bottom", label: "Top bottom" },
                    { value: "center-top", label: "Center top" },
                    { value: "center-center", label: "Center center" },
                    { value: "center-bottom", label: "Center bottom" },
                    { value: "bottom-top", label: "Bottom top" },
                    { value: "bottom-center", label: "Bottom center" },
                    { value: "bottom-bottom", label: "Bottom bottom" }
                ]}
            />
            
          </PanelBody>
        </InspectorControls>
      </Fragment>
    );
  };
}, 'withInspectorControls');

addFilter(
  'blocks.registerBlockType',
  'po-personal/attribute-extension',
  addAttributes
);

addFilter(
  'editor.BlockEdit',
  'po-personal/with-inspector-controls',
  withInspectorControls
);