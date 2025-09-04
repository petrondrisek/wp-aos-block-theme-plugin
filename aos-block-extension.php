<?php
/**
 * Plugin Name:       AOS animation for block themes extension
 * Description:       Adds animation section for each block.
 * Version:           1.0.0
 * Requires at least: 6.7
 * Requires PHP:      7.4
 * Author:            Petr Ondříšek
 * License:           GPL-2.0-or-later
 * License URI:       https://www.gnu.org/licenses/gpl-2.0.html
 * Text Domain:       aos-block-extension
 *
 * @package           po-personal
 */

if (!defined('ABSPATH')) {
    exit;
}

if(!defined('WEB_URI')) define('WEB_URI', get_site_url());
if(!defined('CONTENT_PATH')) define('CONTENT_PATH', ABSPATH);

require_once __DIR__ . '/inc/ScriptManager_class.php';
require_once __DIR__ . '/inc/StyleManager_class.php';
include_once __DIR__ . '/AOS_render.php';

// Styles
$styleManager = new StyleManager('/wp-content/plugins/aos-block-extension/');
$styleManager->register_style('aos-css', 'assets/css/aos.css', [], false, "all", false);
add_action('wp_enqueue_scripts', [$styleManager, 'init_styles']);

// Scripts
$scriptManager = new ScriptManager('/wp-content/plugins/aos-block-extension/');
$scriptManager->register_script('aos-js', 'assets/js/aos.js', [], false, [], false);
$scriptManager->register_script('aos-init', 'assets/js/aos-init.js', ['aos-js'], false, [], false);
add_action('wp_enqueue_scripts', [$scriptManager, 'init_scripts']);