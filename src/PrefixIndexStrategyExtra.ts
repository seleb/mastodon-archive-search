import { IIndexStrategy } from 'js-search';

export class PrefixIndexStrategyExtra implements IIndexStrategy {
	// eslint-disable-next-line class-methods-use-this
	expandToken(token: string): Array<string> {
		let expandedTokens = [];

		// standard prefix strategy
		let string = '';
		for (let i = 0, length = token.length; i < length; ++i) {
			string += token.charAt(i);
			expandedTokens.push(string);
		}

		// additional strategy excluding non-alphanumeric characters
		string = '';
		for (let i = 0, length = token.length; i < length; ++i) {
			string += token.charAt(i).replace(/[^a-zа-яё0-9\-']/i, '');
			expandedTokens.push(string);
		}

		return Array.from(new Set(expandedTokens));
	}
}
