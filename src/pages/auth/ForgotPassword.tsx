import { Box, Button, Card, Flex, Link as RadixLink, Text, TextField } from '@radix-ui/themes';
import { useState, type JSX } from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../features/auth/auth.hook';
import { useToast } from '../../features/toast';

const ForgotPassword = (): JSX.Element => {
	const [email, setEmail] = useState('');
	const [error, setError] = useState('');
	const { resetPasswordForEmail } = useAuth();
	const navigate = useNavigate();
	const { showToast } = useToast();

	const handleSubmit = async (): Promise<void> => {
		setError('');
		if (!email) {
			setError('Email is required.');
			return;
		}

		const res = await resetPasswordForEmail(email);
		if (res.error) {
			showToast({
				title: 'Password Recovery Error',
				description: res.error.message,
				variant: 'error'
			});
			return;
		}

		showToast({
			title: 'Password Recovery Successful',
			description: `The instructions to reset your password have been sent to ${email}`,
			variant: 'success'
		});

		navigate('/login', { replace: true });
	};

	return (
		<Flex width="100%" align={'center'} justify={'center'}>
			<Box width="360px">
				<Card size="3">
					<Text as="div" size="4" weight="medium">
						Reset Password
					</Text>
					<Text as="p" size="1" mb="6">
						Enter your email to receive reset instructions
					</Text>
					<Text as="p" size="2" mb="1">
						Email
					</Text>
					<TextField.Root
						variant="soft"
						placeholder="you@company.com"
						value={email}
						onChange={e => setEmail(e.target.value)}
						color={error && !email ? 'red' : 'indigo'}
					/>
					<Flex mt="6">
						<Button style={{ flex: 1 }} onClick={handleSubmit}>
							Send Reset Link
						</Button>
					</Flex>
					{error && (
						<Text color="red" size="2">
							{error}
						</Text>
					)}
					<Flex justify="center">
						<RadixLink asChild size="2" mt="4">
							<RouterLink to="/login">Back to sign in</RouterLink>
						</RadixLink>
					</Flex>
				</Card>
			</Box>
		</Flex>
	);
};

export default ForgotPassword;
