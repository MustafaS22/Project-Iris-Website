-- Sparkle build and signature for releases imported or published from the terminal.
-- Web-desk uploads keep these values in R2 object metadata; the appcast reads either.
ALTER TABLE `releases` ADD `build` text;
--> statement-breakpoint
ALTER TABLE `releases` ADD `signature` text;
