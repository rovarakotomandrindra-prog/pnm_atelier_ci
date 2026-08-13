"""Simple wallet handling a balance."""


class Wallet:
    """Hold a balance and allow adding to or removing from it."""

    def __init__(self, balance):
        """
        Initialisation of Wallet class

        Args:
        balance (float): The first number.
        """
        self.balance = balance

    def set_balance(self, val):
        """Add val to the current balance.

        Args:
        val (float): The amount to add.
        """
        self.balance = self.balance + val

    def get_balance(self):
        """Return the current balance."""
        return self.balance

    def remove_balance(self, val):
        """Subtract val from the current balance.

        Args:
        val (float): The amount to remove.
        """
        self.balance = self.balance - val
