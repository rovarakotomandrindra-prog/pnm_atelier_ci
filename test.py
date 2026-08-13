"""Unit tests for the Wallet class."""

from wallet import Wallet


def test_getbalance():
    """get_balance returns the balance after an addition."""
    obj = Wallet(0)
    obj.set_balance(20)
    assert obj.get_balance() == 20

def test_removebalance():
    """remove_balance subtracts the given amount."""
    obj = Wallet(50)
    obj.remove_balance(20)
    assert obj.get_balance() == 30

def test_setbalance():
    """set_balance adds the given amount to the balance."""
    obj = Wallet(0)
    obj.set_balance(40)
    assert obj.get_balance() == 40
