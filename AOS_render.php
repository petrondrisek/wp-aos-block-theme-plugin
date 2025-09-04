<?php
add_filter('render_block', function($block_content, $block) {
    if (!empty($block['attrs']['AosAnimationType']) && $block['attrs']['AosAnimationType'] !== "default") {
        $attributes = $block['attrs'];
        $aos = ' data-aos="' . esc_attr($attributes['AosAnimationType']) . '"';

        if(isset($attributes["AosAnimationDelay"]) && $attributes["AosAnimationDelay"] !== 0)
            $aos .= ' data-aos-delay="' . esc_attr($attributes['AosAnimationDelay'] ?? 0) . '"';

        if(isset($attributes["AosAnimationDuration"]) && $attributes["AosAnimationDuration"] !== 0)
        $aos .= ' data-aos-duration="' . esc_attr($attributes['AosAnimationDuration'] ?? 1000) . '"';

        if(isset($attributes["AosAnimationOffset"]) && $attributes["AosAnimationOffset"] !== 0)
        $aos .= ' data-aos-offset="' . esc_attr($attributes['AosAnimationOffset'] ?? 0) . '"';

        if(isset($attributes["AosAnimationEasing"]) && $attributes["AosAnimationEasing"] !== "default")
        $aos .= ' data-aos-easing="' . esc_attr($attributes['AosAnimationEasing'] ?? "ease") . '"';

        if(isset($attributes["AosAnimationAnchorPlacement"]) && $attributes["AosAnimationAnchorPlacement"] !== "default")
        $aos .= ' data-aos-anchor-placement="' . esc_attr($attributes['AosAnimationAnchorPlacement'] ?? "default") . '"';

        $block_content = preg_replace('/(<[^>]+\s?class="[^"]*")/', '$1' . $aos, $block_content, 1);
    }
    return $block_content;
}, 10, 2);

add_action('enqueue_block_editor_assets', function () {
    $asset = include CONTENT_PATH . '/wp-content/plugins/aos-block-extension/build/AOS_Inspector.asset.php';

    wp_enqueue_script(
        'aos-animations-inspector',
        WEB_URI . '/wp-content/plugins/aos-block-extension/build/AOS_Inspector.js',
        $asset['dependencies'],
        $asset['version'],
        true
    );
});