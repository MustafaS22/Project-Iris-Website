-- Web-desk uploads carry their Sparkle build and signature into the release record.
ALTER TABLE `uploads` ADD `build` text;
--> statement-breakpoint
ALTER TABLE `uploads` ADD `signature` text;
